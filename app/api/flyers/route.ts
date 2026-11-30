import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { readFile, writeFile } from "fs/promises";
import { join } from "path";
import { connectDB } from "@/lib/mongodb";
import FlyerModel from "@/models/Flyer";

const flyerSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional().default(""),
  image: z.string().min(1, "Image is required"),
  startDate: z.string().optional().default(""),
  endDate: z.string().optional().default(""),
  isActive: z.boolean().optional().default(true),
  order: z.number().optional().default(0),
});

const JSON_PATH = join(process.cwd(), "data", "flyers.json");

async function readFlyersFromFile(): Promise<any[]> {
  try {
    const raw = await readFile(JSON_PATH, "utf8");
    return JSON.parse(raw);
  } catch {
    return [
      {
        id: "flyer-weekly-specials",
        title: "Weekly Specials & Featured Deals",
        description: "Explore our latest deals, featured pets, and high-quality supplies currently on special in-store and online.",
        image: "/images/flyers.png",
        isActive: true,
        order: 1,
        createdAt: new Date().toISOString(),
      },
    ];
  }
}

async function writeFlyersToFile(flyers: any[]) {
  try {
    await writeFile(JSON_PATH, JSON.stringify(flyers, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to write flyers.json:", err);
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const all = searchParams.get("all") === "true";

    try {
      await connectDB();
      const filter: Record<string, any> = all ? {} : { isActive: true };
      let flyers = await FlyerModel.find(filter).sort({ order: 1, createdAt: -1 }).lean();

      if (flyers.length === 0) {
        // Seed from JSON file
        const fileFlyers = await readFlyersFromFile();
        if (fileFlyers.length > 0) {
          await FlyerModel.insertMany(fileFlyers);
          flyers = await FlyerModel.find(filter).sort({ order: 1, createdAt: -1 }).lean();
        }
      }

      return NextResponse.json({ success: true, count: flyers.length, flyers }, { status: 200 });
    } catch (dbErr) {
      console.warn("MongoDB unavailable in GET /api/flyers, falling back to JSON:", dbErr);
      const fileFlyers = await readFlyersFromFile();
      const filtered = all ? fileFlyers : fileFlyers.filter((f) => f.isActive !== false);
      return NextResponse.json({ success: true, count: filtered.length, flyers: filtered }, { status: 200 });
    }
  } catch (error) {
    console.error("GET /api/flyers error:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch flyers" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = flyerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.issues?.[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const flyerData = {
      ...parsed.data,
      id: parsed.data.id || `flyer-${Date.now()}`,
      order: parsed.data.order ?? 0,
      isActive: parsed.data.isActive ?? true,
      createdAt: new Date().toISOString(),
    };

    // Update local JSON file
    const fileFlyers = await readFlyersFromFile();
    fileFlyers.unshift(flyerData);
    await writeFlyersToFile(fileFlyers);

    // Update MongoDB if available
    try {
      await connectDB();
      const created = await FlyerModel.create(flyerData);
      return NextResponse.json({ success: true, flyer: created }, { status: 201 });
    } catch (dbErr) {
      console.warn("MongoDB unavailable in POST /api/flyers, saved to JSON:", dbErr);
      return NextResponse.json({ success: true, flyer: flyerData }, { status: 201 });
    }
  } catch (error) {
    console.error("POST /api/flyers error:", error);
    return NextResponse.json({ success: false, message: "Failed to create flyer" }, { status: 500 });
  }
}
