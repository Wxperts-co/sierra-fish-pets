import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import SpecialOrderPetModel from "@/models/SpecialOrderPet";

const petItemSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  category: z.enum(["fish", "reptile", "bird"]),
  type: z.string().min(1, "Species / Type is required"),
  leadTime: z.string().optional().default("1-2 Weeks"),
  image: z.string().optional().default(""),
  description: z.string().optional().default(""),
  careDetails: z.string().optional().default(""),
  status: z.enum(["available", "unavailable"]).default("available"),
});

const bulkSchema = z.object({
  pets: z.array(petItemSchema).min(1, "At least one pet record is required"),
});

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const parsed = bulkSchema.safeParse(body);

    if (!parsed.success) {
      const perr: any = parsed.error;
      return NextResponse.json(
        {
          success: false,
          message: perr.errors?.[0]?.message || "Validation failed on uploaded items",
        },
        { status: 400 }
      );
    }

    const { pets } = parsed.data;
    const results = {
      imported: 0,
      updated: 0,
      errors: [] as string[],
    };

    const operations = pets.map((p, idx) => {
      const id = p.id && p.id.trim() ? p.id.trim() : `sp-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 6)}`;
      return {
        updateOne: {
          filter: { id },
          update: {
            $set: {
              id,
              name: p.name.trim(),
              category: p.category,
              type: p.type.trim(),
              leadTime: p.leadTime || "1-2 Weeks",
              image: p.image || "",
              description: p.description || "",
              careDetails: p.careDetails || "",
              status: p.status || "available",
            },
          },
          upsert: true,
        },
      };
    });

    const bulkRes = await SpecialOrderPetModel.bulkWrite(operations);

    results.imported = (bulkRes.upsertedCount || 0) + (bulkRes.insertedCount || 0);
    results.updated = bulkRes.modifiedCount || 0;

    return NextResponse.json(
      {
        success: true,
        message: `Successfully processed ${pets.length} special order pet(s) (${results.imported} new, ${results.updated} updated).`,
        results,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("POST /api/special-order-pets/bulk error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to bulk upload special order pets",
      },
      { status: 500 }
    );
  }
}
