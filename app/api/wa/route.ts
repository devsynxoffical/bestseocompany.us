import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** WhatsApp click counter for non-Hostinger builds: logs the click. Hostinger uses hostinger/api/wa.php. */
export async function POST(req: Request) {
  const data = (await req.json().catch(() => ({}))) as { page?: string; placement?: string };
  console.log("whatsapp_click", JSON.stringify({ page: String(data.page ?? "").slice(0, 200), placement: String(data.placement ?? "").slice(0, 40), at: new Date().toISOString() }));
  return new NextResponse(null, { status: 204 });
}
