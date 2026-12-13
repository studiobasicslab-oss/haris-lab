import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const filePath = path.join(process.cwd(), "public", "2027_Life_Adventure_Journal.pdf");
  const pdfBuffer = await readFile(filePath);

  return new Response(pdfBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="2027_Life_Adventure_Journal.pdf"',
      "Content-Length": String(pdfBuffer.byteLength),
      "Cache-Control": "public, max-age=86400",
    },
  });
}
