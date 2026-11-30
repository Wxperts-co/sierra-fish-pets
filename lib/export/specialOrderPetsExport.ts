import * as XLSX from "xlsx";
import axios from "axios";

export interface SpecialOrderPetExcelRow {
  ID?: string;
  Name: string;
  Category: "fish" | "reptile" | "bird";
  "Species / Type": string;
  "Estimated Arrival"?: string;
  "Image URL"?: string;
  Description?: string;
  "Care Details"?: string;
  Status?: "available" | "unavailable";
}

export function downloadSpecialOrderTemplate() {
  const sampleRows: SpecialOrderPetExcelRow[] = [
    {
      ID: "",
      Name: "Green Cheek Conure",
      Category: "bird",
      "Species / Type": "Conures",
      "Estimated Arrival": "1-2 Weeks",
      "Image URL": "/images/services/s2.png",
      Description: "Gentle, hand-fed juvenile conures from certified ethical aviary breeders.",
      "Care Details": "Minimum 24x24 cage, fresh chop, pellets, out-of-cage enrichment.",
      Status: "available",
    },
    {
      ID: "",
      Name: "Cockatiel (Pied / Pearl)",
      Category: "bird",
      "Species / Type": "Cockatiels",
      "Estimated Arrival": "1-2 Weeks",
      "Image URL": "",
      Description: "Affectionate whistle companions, well socialized.",
      "Care Details": "Fresh seeds, pellets, clean water, gentle handling.",
      Status: "available",
    },
    {
      ID: "",
      Name: "Bearded Dragon (Citrus / Hypo Morph)",
      Category: "reptile",
      "Species / Type": "Bearded Dragons",
      "Estimated Arrival": "1-2 Weeks",
      "Image URL": "",
      Description: "Vibrant captive-bred juvenile bearded dragons acclimated to handling.",
      "Care Details": "T5 HO UVB lighting, 105F basking zone, live gut-loaded dubia / greens.",
      Status: "available",
    },
    {
      ID: "",
      Name: "Crested Gecko (Harlequin)",
      Category: "reptile",
      "Species / Type": "Crested Geckos",
      "Estimated Arrival": "1-2 Weeks",
      "Image URL": "",
      Description: "Room-temperature friendly geckos with striking pattern morphs.",
      "Care Details": "Arboreal enclosure, misting twice daily, complete powdered diet.",
      Status: "available",
    },
    {
      ID: "",
      Name: "Russian Tortoise",
      Category: "reptile",
      "Species / Type": "Tortoises",
      "Estimated Arrival": "1-2 Weeks",
      "Image URL": "",
      Description: "Hardy, active herbivorous small tortoise.",
      "Care Details": "Broad shallow substrate, UVB lighting, calcium-dusted leafy greens.",
      Status: "available",
    },
    {
      ID: "",
      Name: "Wild Blue Face Discus",
      Category: "fish",
      "Species / Type": "Discus & Wild Angels",
      "Estimated Arrival": "2-3 Weeks",
      "Image URL": "",
      Description: "Quarantined wild-caught Discus selected for peak color and body shape.",
      "Care Details": "Soft warm water (82-86F), low TDS, frequent clean water changes.",
      Status: "available",
    },
  ];

  const worksheet = XLSX.utils.json_to_sheet(sampleRows, {
    header: [
      "ID",
      "Name",
      "Category",
      "Species / Type",
      "Estimated Arrival",
      "Image URL",
      "Description",
      "Care Details",
      "Status",
    ],
  });

  // Set column widths for readability
  worksheet["!cols"] = [
    { wch: 15 }, // ID
    { wch: 28 }, // Name
    { wch: 14 }, // Category
    { wch: 22 }, // Species / Type
    { wch: 18 }, // Estimated Arrival
    { wch: 24 }, // Image URL
    { wch: 45 }, // Description
    { wch: 40 }, // Care Details
    { wch: 14 }, // Status
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Special Order Pets");
  XLSX.writeFile(workbook, "special-order-pets-template.xlsx");
}

export function exportSpecialOrderPetsToExcel(pets: any[]) {
  if (!pets || pets.length === 0) {
    throw new Error("No special order pets available to export");
  }

  const rows = pets.map((p) => ({
    ID: p.id || "",
    Name: p.name || "",
    Category: p.category || "fish",
    "Species / Type": p.type || "",
    "Estimated Arrival": p.leadTime || "1-2 Weeks",
    "Image URL": p.image || "",
    Description: p.description || "",
    "Care Details": p.careDetails || "",
    Status: p.status || "available",
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet["!cols"] = [
    { wch: 18 },
    { wch: 28 },
    { wch: 14 },
    { wch: 22 },
    { wch: 18 },
    { wch: 24 },
    { wch: 45 },
    { wch: 40 },
    { wch: 14 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Special Order Pets");

  const yyyy = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(workbook, `special-order-pets-${yyyy}.xlsx`);
}

export async function importSpecialOrderPetsFromExcel(file: File): Promise<any> {
  if (!file) {
    throw new Error("No file selected for import");
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const data = e.target?.result;
        if (!data) throw new Error("Could not read file data");

        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        if (!sheetName) throw new Error("Excel file is empty");

        const sheet = workbook.Sheets[sheetName];
        const rawJson: any[] = XLSX.utils.sheet_to_json(sheet, { defval: "" });

        if (!rawJson || rawJson.length === 0) {
          throw new Error("No pet rows found in the uploaded file");
        }

        const validPets = rawJson
          .map((row: any) => {
            const rawCat = (row.Category || row.category || "").toString().trim().toLowerCase();
            let category: "fish" | "reptile" | "bird" = "fish";
            if (rawCat.includes("bird") || rawCat.includes("avian") || rawCat.includes("parrot")) {
              category = "bird";
            } else if (rawCat.includes("reptile") || rawCat.includes("lizard") || rawCat.includes("snake") || rawCat.includes("tortoise")) {
              category = "reptile";
            } else {
              category = "fish";
            }

            const name = (row.Name || row.name || "").toString().trim();
            const type = (
              row["Species / Type"] ||
              row["Species/Type"] ||
              row.Type ||
              row.type ||
              row.Species ||
              row.species ||
              (category === "bird" ? "Exotic Bird" : category === "reptile" ? "Exotic Reptile" : "Tropical Fish")
            ).toString().trim();

            const leadTime = (
              row["Estimated Arrival"] ||
              row["Lead Time"] ||
              row.leadTime ||
              "1-2 Weeks"
            ).toString().trim();

            const image = (row["Image URL"] || row.image || "").toString().trim();
            const description = (row.Description || row.description || "").toString().trim();
            const careDetails = (row["Care Details"] || row.careDetails || "").toString().trim();
            const rawStatus = (row.Status || row.status || "available").toString().trim().toLowerCase();
            const status = rawStatus === "unavailable" ? "unavailable" : "available";
            const id = (row.ID || row.id || "").toString().trim();

            return {
              id: id || undefined,
              name,
              category,
              type,
              leadTime,
              image,
              description,
              careDetails,
              status,
            };
          })
          .filter((p) => p.name.length > 0);

        if (validPets.length === 0) {
          throw new Error("No valid pets with a 'Name' column were found in the file.");
        }

        const res = await axios.post("/api/special-order-pets/bulk", {
          pets: validPets,
        });

        resolve(res.data);
      } catch (err) {
        reject(err);
      }
    };

    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
}
