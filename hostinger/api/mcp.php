<?php
/**
 * POST /mcp  (rewritten here by .htaccess)
 * A small, read-only MCP server (Streamable HTTP transport, JSON responses, no sessions, no auth).
 * It lets AI agents look up Best SEO Company's pages, services and contact details.
 * Data comes from the static build: api/site-index.json (made by scripts/md-export.mjs),
 * the Markdown copy of each page, and llms.txt. Nothing is written and no email is sent.
 */
declare(strict_types=1);

const SERVER_NAME = 'bestseocompany-us';
const SERVER_TITLE = 'Best SEO Company';
const SERVER_VERSION = '1.0.0';
const SUPPORTED = ['2025-06-18', '2025-03-26', '2024-11-05'];
$root = dirname(__DIR__);

// PHP 7.4 / 8.0 fallbacks (Hostinger plans can run older PHP).
if (!function_exists('array_is_list')) { function array_is_list(array $a): bool { return $a === [] || array_keys($a) === range(0, count($a) - 1); } }
if (!function_exists('str_contains')) { function str_contains(string $h, string $n): bool { return $n === '' || strpos($h, $n) !== false; } }

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') {
    // No server-to-client stream is offered on GET (allowed by the spec).
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    header('Content-Type: application/json');
    echo json_encode(['error' => 'This MCP endpoint accepts JSON-RPC over POST. See /.well-known/mcp/server-card.json']);
    exit;
}

header('Content-Type: application/json; charset=utf-8');
$raw = (string) file_get_contents('php://input');
if (strlen($raw) > 65536) { http_response_code(413); echo json_encode(err(null, -32600, 'Request too large')); exit; }
$msg = json_decode($raw, true);
if (!is_array($msg)) { http_response_code(400); echo json_encode(err(null, -32700, 'Parse error')); exit; }

$batch = array_is_list($msg);
$out = [];
foreach ($batch ? $msg : [$msg] as $m) {
    $r = handle(is_array($m) ? $m : [], $root);
    if ($r !== null) $out[] = $r;
}
if (!$out) { http_response_code(202); exit; } // notifications only
echo json_encode($batch ? $out : $out[0], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

function err($id, int $code, string $message): array {
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]];
}
function ok($id, array $result): array {
    return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result];
}
function text(string $t, bool $isError = false): array {
    return ['content' => [['type' => 'text', 'text' => $t]], 'isError' => $isError];
}

function tools(): array {
    return [
        ['name' => 'get_business_info', 'title' => 'Business info',
         'description' => 'Who Best SEO Company is: services, pricing, free offers, published results and how to contact us (email, WhatsApp, contact form).',
         'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
         'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false]],
        ['name' => 'search_pages', 'title' => 'Search pages',
         'description' => 'Find pages on bestseocompany.us (services, industries, locations, guides, blog posts, free tools) whose title or description matches a query.',
         'inputSchema' => ['type' => 'object', 'properties' => [
             'query' => ['type' => 'string', 'description' => 'Words to look for, e.g. "dentist seo" or "pricing"'],
             'limit' => ['type' => 'integer', 'minimum' => 1, 'maximum' => 25, 'default' => 10]],
             'required' => ['query']],
         'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false]],
        ['name' => 'get_page', 'title' => 'Read a page',
         'description' => 'Return the Markdown version of one page on bestseocompany.us, e.g. "/pricing" or "/industries/hvac-seo".',
         'inputSchema' => ['type' => 'object', 'properties' => [
             'path' => ['type' => 'string', 'description' => 'Page path starting with "/" (a full https://www.bestseocompany.us URL also works)']],
             'required' => ['path']],
         'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false]],
    ];
}

function index(string $root): array {
    $j = @file_get_contents($root . '/api/site-index.json');
    $a = $j ? json_decode($j, true) : null;
    return is_array($a) ? $a : [];
}

function handle(array $m, string $root): ?array {
    $id = $m['id'] ?? null;
    $method = $m['method'] ?? '';
    $isNotification = !array_key_exists('id', $m);
    $p = is_array($m['params'] ?? null) ? $m['params'] : [];

    if ($isNotification) return null;
    switch ($method) {
        case 'initialize':
            $v = in_array($p['protocolVersion'] ?? '', SUPPORTED, true) ? $p['protocolVersion'] : SUPPORTED[0];
            return ok($id, [
                'protocolVersion' => $v,
                'capabilities' => ['tools' => ['listChanged' => false]],
                'serverInfo' => ['name' => SERVER_NAME, 'title' => SERVER_TITLE, 'version' => SERVER_VERSION],
                'instructions' => 'Read-only access to bestseocompany.us. Use get_business_info for facts and contact details, search_pages to find a page, and get_page to read it.',
            ]);
        case 'ping':
            return ok($id, []);
        case 'tools/list':
            return ok($id, ['tools' => tools()]);
        case 'tools/call':
            return ok($id, call((string) ($p['name'] ?? ''), is_array($p['arguments'] ?? null) ? $p['arguments'] : [], $root));
        case 'resources/list':
            return ok($id, ['resources' => []]);
        case 'prompts/list':
            return ok($id, ['prompts' => []]);
        default:
            return err($id, -32601, 'Method not found: ' . $method);
    }
}

function call(string $name, array $args, string $root): array {
    if ($name === 'get_business_info') {
        $t = @file_get_contents($root . '/llms.txt');
        return $t ? text($t) : text('Business info is not available right now.', true);
    }
    if ($name === 'search_pages') {
        $q = strtolower(trim((string) ($args['query'] ?? '')));
        if ($q === '') return text('Give a query.', true);
        $limit = max(1, min(25, (int) ($args['limit'] ?? 10)));
        $words = array_filter(preg_split('/\s+/', $q));
        $hits = [];
        foreach (index($root) as $pg) {
            $hay = strtolower($pg['title'] . ' ' . $pg['description'] . ' ' . str_replace(['/', '-'], ' ', $pg['path']));
            $score = 0;
            $title = strtolower($pg['title']);
            foreach ($words as $w) if (str_contains($hay, $w)) $score += str_contains($title, $w) ? 3 : 1;
            if ($score) $hits[] = [$score, $pg];
        }
        usort($hits, static fn($a, $b) => $b[0] <=> $a[0]);
        if (!$hits) return text('No pages matched "' . $q . '".');
        $lines = [];
        foreach (array_slice($hits, 0, $limit) as [, $pg]) {
            $lines[] = '- ' . $pg['title'] . ' (https://www.bestseocompany.us' . $pg['path'] . '): ' . $pg['description'];
        }
        return text(implode("\n", $lines));
    }
    if ($name === 'get_page') {
        $path = (string) ($args['path'] ?? '');
        $path = preg_replace('#^https?://(www\.)?bestseocompany\.us#i', '', $path);
        $path = '/' . trim((string) parse_url($path, PHP_URL_PATH), '/');
        if (!preg_match('#^/[a-z0-9/_-]*$#', $path) || str_contains($path, '..')) return text('Invalid path.', true);
        $known = array_column(index($root), 'path');
        if (!in_array($path, $known, true)) return text('No page at ' . $path . '. Use search_pages to find one.', true);
        $file = $root . ($path === '/' ? '/index' : $path) . '.md';
        $md = @file_get_contents($file);
        return $md ? text($md) : text('That page is not available right now.', true);
    }
    return text('Unknown tool: ' . $name, true);
}
