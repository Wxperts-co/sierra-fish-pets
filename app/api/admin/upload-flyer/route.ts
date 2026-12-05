import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const isLegacyOverwrite = formData.get("overwrite") === "true";

    if (!file) {
      return NextResponse.json(
        { success: false, message: "No file provided" },
        { status: 400 }
      );
    }

    // Verify it is an image
    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { success: false, message: "Please upload an image file (PNG, JPG, WEBP)" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (isLegacyOverwrite) {
      // Direct replace of primary /images/flyers.png
      const dirPath = join(process.cwd(), "public", "images");
      await mkdir(dirPath, { recursive: true });
      const filePath = join(dirPath, "flyers.png");
      await writeFile(filePath, buffer);
      return NextResponse.json(
        { success: true, url: "/images/flyers.png" },
        { status: 200 }
      );
    }

    // Save with unique name outside project root so Next.js production serves it dynamically via /api/uploads/
    const dirPath = join(process.cwd(), "..", "sierra-uploads", "flyers");
    await mkdir(dirPath, { recursive: true });

    const originalName = file.name || "flyer.png";
    const cleanExt = originalName.split(".").pop()?.toLowerCase() || "png";
    const cleanBase = originalName
      .replace(/\.[^/.]+$/, "")
      .replace(/\s+/g, "-")
      .replace(/[^a-zA-Z0-9_-]/g, "");

    const filename = `${Date.now()}-${cleanBase}.${cleanExt}`;
    const filePath = join(dirPath, filename);
    await writeFile(filePath, buffer);

    const publicUrl = `/api/uploads/flyers/${filename}`;

    return NextResponse.json(
      { success: true, url: publicUrl },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error uploading weekly flyer image:", error);
    return NextResponse.json(
      { success: false, message: "Failed to upload flyer image" },
      { status: 500 }
    );
  }
}
