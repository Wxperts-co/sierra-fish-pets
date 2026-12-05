import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { basename, join } from "path";

const MIME_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
};

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await params;
    const safeName = basename(filename || "");
    if (!safeName) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const candidates = [
      join(process.cwd(), "public", "images", "flyers", safeName),
      join(process.cwd(), "..", "sierra-uploads", "flyers", safeName),
    ];

    let fileBuffer: Buffer | null = null;
    for (const filePath of candidates) {
      try {
        fileBuffer = await readFile(filePath);
        break;
      } catch {
        // Try next candidate
      }
    }

    if (!fileBuffer) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const ext = safeName.split(".").pop()?.toLowerCase() || "";
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    return new NextResponse(new Uint8Array(fileBuffer), {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not Found", { status: 404 });
  }
}
