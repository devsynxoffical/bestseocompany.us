<?php
/**
 * WhatsApp click counter.
 *   POST /api/wa        {"page": "/uk/london", "placement": "location_hero"}  -> counts one click
 *   GET  /api/wa-stats  -> totals: today, last 7 and 30 days, all time, by page, by button, by day
 * Stores only UTC time, page path and button placement (no IP address or personal data),
 * in WA_LOG_FILE outside the web root. Sent by navigator.sendBeacon, so it never slows the button.
 */
declare(strict_types=1);
require __DIR__ . '/config.php';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');

$file = defined('WA_LOG_FILE') ? WA_LOG_FILE : '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json; charset=utf-8');
    if ($file === '') { http_response_code(204); exit; }
    $data = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($data)) $data = [];
    $page = is_string($data['page'] ?? null) ? $data['page'] : '';
    $placement = is_string($data['placement'] ?? null) ? $data['placement'] : '';
    // Only site paths and simple button names are accepted.
    if (!preg_match('#^/[A-Za-z0-9/_\-.]{0,200}$#', $page)) $page = '/';
    if (!preg_match('/^[a-z0-9_]{1,40}$/', $placement)) $placement = 'unknown';

    // Rate limit so bots or double taps cannot inflate the count: 20 clicks per visitor per 10 minutes.
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $rl = sys_get_temp_dir() . '/bsc_wa_' . md5($ip);
    $hits = array_filter(array_map('intval', @file($rl, FILE_IGNORE_NEW_LINES) ?: []), static fn($t) => $t > time() - 600);
    if (count($hits) >= 20) { http_response_code(204); exit; }
    $hits[] = time();
    @file_put_contents($rl, implode("\n", $hits));

    $fh = @fopen($file, 'a');
    if ($fh) {
        if (flock($fh, LOCK_EX)) { fputcsv($fh, [gmdate('c'), $page, $placement]); flock($fh, LOCK_UN); }
        fclose($fh);
    }
    http_response_code(204);
    exit;
}

if (!isset($_GET['stats'])) { http_response_code(405); header('Content-Type: text/plain'); echo 'Method not allowed.'; exit; }

// ---- Totals page ----
$rows = [];
if ($file !== '' && is_readable($file)) {
    $fh = fopen($file, 'r');
    while (($r = fgetcsv($fh)) !== false) { if (count($r) >= 3) $rows[] = $r; }
    fclose($fh);
}
$now = time();
$today = gmdate('Y-m-d', $now);
$count = ['today' => 0, '7' => 0, '30' => 0, 'all' => count($rows)];
$byPage = []; $byPlace = []; $byDay = [];
foreach ($rows as [$t, $page, $place]) {
    $ts = strtotime($t) ?: 0;
    $day = gmdate('Y-m-d', $ts);
    if ($day === $today) $count['today']++;
    if ($ts > $now - 7 * 86400) $count['7']++;
    if ($ts > $now - 30 * 86400) { $count['30']++; $byDay[$day] = ($byDay[$day] ?? 0) + 1; }
    $byPage[$page] = ($byPage[$page] ?? 0) + 1;
    $byPlace[$place] = ($byPlace[$place] ?? 0) + 1;
}
arsort($byPage); arsort($byPlace); krsort($byDay);

if (($_GET['format'] ?? '') === 'json') {
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['totals' => $count, 'byPage' => $byPage, 'byButton' => $byPlace, 'byDay' => $byDay], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    exit;
}

header('Content-Type: text/html; charset=utf-8');
$h = static fn($s) => htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
$table = static function (string $title, array $data, string $col) use ($h): string {
    if (!$data) return "<h2>{$h($title)}</h2><p>No clicks yet.</p>";
    $out = "<h2>{$h($title)}</h2><table><tr><th>{$h($col)}</th><th>Clicks</th></tr>";
    foreach ($data as $k => $v) $out .= "<tr><td>{$h($k)}</td><td>{$h($v)}</td></tr>";
    return $out . '</table>';
};
echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>WhatsApp clicks</title>';
echo '<style>body{font:16px/1.5 system-ui,sans-serif;margin:24px auto;max-width:760px;padding:0 16px;color:#111;background:#fff}h1{font-size:24px}h2{font-size:18px;margin-top:28px}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}.card{border:1px solid #ddd;border-radius:10px;padding:12px}.card b{display:block;font-size:28px;color:#128C7E}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #eee;padding:6px 8px;text-align:left;word-break:break-all}th:last-child,td:last-child{text-align:right;width:80px}</style></head><body>';
echo '<h1>WhatsApp button clicks</h1><p>Counted on bestseocompany.us. Times are UTC. Each visitor can add at most 20 clicks per 10 minutes.</p>';
echo '<div class="cards">';
foreach (['today' => 'Today', '7' => 'Last 7 days', '30' => 'Last 30 days', 'all' => 'All time'] as $k => $label) echo "<div class=\"card\">{$h($label)}<b>{$h($count[$k])}</b></div>";
echo '</div>';
echo $table('By day (last 30 days)', $byDay, 'Day');
echo $table('By page', $byPage, 'Page');
echo $table('By button', $byPlace, 'Button');
echo '</body></html>';
