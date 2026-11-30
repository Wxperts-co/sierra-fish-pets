import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile } from "fs/promises";
import { join } from "path";
import { connectDB } from "@/lib/mongodb";
import FlyerModel from "@/models/Flyer";

const JSON_PATH = join(process.cwd(), "data", "flyers.json");

async function readFlyersFromFile(): Promise<any[]> {
  try {
    const raw = await readFile(JSON_PATH, "utf8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeFlyersToFile(flyers: any[]) {
  try {
    await writeFile(JSON_PATH, JSON.stringify(flyers, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to write flyers.json:", err);
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    try {
      await connectDB();
      const flyer = await FlyerModel.findOne({ id }).lean();
      if (flyer) {
        return NextResponse.json({ success: true, flyer }, { status: 200 });
      }
    } catch {
      // fallback to JSON
    }

    const fileFlyers = await readFlyersFromFile();
    const found = fileFlyers.find((f) => f.id === id);
    if (!found) {
      return NextResponse.json({ success: false, message: "Flyer not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, flyer: found }, { status: 200 });
  } catch (error) {
    console.error("GET /api/flyers/[id] error:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch flyer" }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Update local JSON
    const fileFlyers = await readFlyersFromFile();
    const index = fileFlyers.findIndex((f) => f.id === id);
    let updatedFlyer = null;

    if (index !== -1) {
      fileFlyers[index] = { ...fileFlyers[index], ...body, id };
      updatedFlyer = fileFlyers[index];
      await writeFlyersToFile(fileFlyers);
    }

    try {
      await connectDB();
      const dbFlyer = await FlyerModel.findOneAndUpdate({ id }, body, { new: true }).lean();
      if (dbFlyer) {
        return NextResponse.json({ success: true, flyer: dbFlyer }, { status: 200 });
      }
    } catch {
      // ignore db error if JSON succeeded
    }

    if (updatedFlyer) {
      return NextResponse.json({ success: true, flyer: updatedFlyer }, { status: 200 });
    }

    return NextResponse.json({ success: false, message: "Flyer not found" }, { status: 404 });
  } catch (error) {
    console.error("PATCH /api/flyers/[id] error:", error);
    return NextResponse.json({ success: false, message: "Failed to update flyer" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Remove from local JSON
    const fileFlyers = await readFlyersFromFile();
    const filtered = fileFlyers.filter((f) => f.id !== id);
    await writeFlyersToFile(filtered);

    try {
      await connectDB();
      await FlyerModel.findOneAndDelete({ id });
    } catch {
      // ignore db error
    }

    return NextResponse.json({ success: true, message: "Flyer deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/flyers/[id] error:", error);
    return NextResponse.json({ success: false, message: "Failed to delete flyer" }, { status: 500 });
  }
}
