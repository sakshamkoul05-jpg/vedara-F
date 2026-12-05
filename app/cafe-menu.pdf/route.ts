import { DATA } from "./data";

export const runtime = "nodejs";
export const dynamic = "force-static";

export async function GET() {
  const bytes = new Uint8Array(Buffer.from(DATA, "base64"));
  return new Response(bytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Cache-Control": "public, max-age=31536000, immutable", "Content-Disposition": "inline; filename=\"cafe-menu.pdf\"",
    },
  });
}
