import { MetadataRoute } from "next";
import blogsData from "@/data/blogs.json";
import servicesData from "@/data/services.json";
import brandsData from "@/data/brands.json";
import sierraEduData from "@/data/sierraedu.json";
import { SERVICE_AREAS } from "@/data/serviceAreas";
import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import CategoryModel from "@/models/Category";
import BlogModel from "@/models/Blog";
import BrandModel from "@/models/Brand";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.sierrafishandpets.com";

  // 1. Core Static Pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/shop`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/arrivals`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/brands`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/education`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sierra-edu`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/services/aquarium/commercial-reef-portfolio`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/services/aquarium/aquarium-philosophy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/customer-stories`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/faqs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/event-calendar`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/flyers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/coupons`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/gift-cards`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/rewards`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${baseUrl}/special-order-animals`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/aquarium-philosophy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about-aqua-jet-water-cleaning-system`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/dog-adoption`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/services/dog-adoption/dogs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/service-areas`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/return-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/shipping`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/policies`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  // Fetch dynamic DB entries with safe fallback
  let dbProducts: any[] = [];
  let dbCategories: any[] = [];
  let dbBlogs: any[] = [];
  let dbBrands: any[] = [];

  try {
    await connectDB();
    [dbProducts, dbCategories, dbBlogs, dbBrands] = await Promise.all([
      ProductModel.find({}, { id: 1, updatedAt: 1, createdAt: 1 }).lean(),
      CategoryModel.find({}, { slug: 1, subcategories: 1 }).lean(),
      BlogModel.find(
        { status: { $ne: "draft" } },
        { slug: 1, categorySlug: 1, updatedAt: 1, publishedAt: 1 }
      ).lean(),
      BrandModel.find({}, { slug: 1 }).lean(),
    ]);
  } catch (err) {
    console.warn("Sitemap DB fetch fallback to static data:", err);
  }

  // 2. Blog Posts Dynamic Routes (DB + static JSON merged)
  const mergedBlogs = dbBlogs.length > 0 ? dbBlogs : blogsData;
  const blogRoutes: MetadataRoute.Sitemap = mergedBlogs
    .filter((post: any) => post.status !== "draft" && post.slug)
    .map((post: any) => {
      let lastModDate: Date;
      try {
        lastModDate = new Date(post.updatedAt || post.publishedAt || Date.now());
        if (isNaN(lastModDate.getTime())) {
          lastModDate = new Date();
        }
      } catch {
        lastModDate = new Date();
      }

      return {
        url: `${baseUrl}/blogs/${post.slug}`,
        lastModified: lastModDate,
        changeFrequency: "weekly" as const,
        priority: 0.85,
      };
    });

  // 3. Blog Category Routes
  const staticBlogCategories = [
    "dog",
    "cat",
    "bird",
    "aquatic",
    "small-animal",
    "reptile",
  ];
  const dynamicBlogCategories = mergedBlogs
    .map((p: any) => p.categorySlug)
    .filter((slug: any): slug is string => Boolean(slug) && slug !== "all");
  const blogCategorySlugs = Array.from(
    new Set([...staticBlogCategories, ...dynamicBlogCategories])
  );

  const blogCategoryRoutes: MetadataRoute.Sitemap = blogCategorySlugs.map(
    (category) => ({
      url: `${baseUrl}/blogs/category/${category}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })
  );

  // 4. Shop Category & Subcategory Routes
  const staticShopCategories = [
    "dog",
    "cat",
    "bird",
    "aquatic",
    "small-animal",
    "reptile",
  ];
  const dbCatSlugs = dbCategories
    .map((c: any) => c.slug)
    .filter((s: any): s is string => Boolean(s));
  const shopCategorySlugs = Array.from(
    new Set([...staticShopCategories, ...dbCatSlugs])
  );

  const shopCategoryRoutes: MetadataRoute.Sitemap = shopCategorySlugs.map(
    (cat) => ({
      url: `${baseUrl}/shop/${cat}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })
  );

  const shopSubcategoryRoutes: MetadataRoute.Sitemap = [];
  for (const cat of dbCategories) {
    if (!cat.slug || !Array.isArray(cat.subcategories)) continue;
    for (const sub of cat.subcategories) {
      if (sub.slug && sub.isActive !== false) {
        shopSubcategoryRoutes.push({
          url: `${baseUrl}/shop/${cat.slug}/${sub.slug}`,
          lastModified: new Date(),
          changeFrequency: "daily" as const,
          priority: 0.75,
        });
      }
    }
  }

  // 5. Product Detail Routes
  const productRoutes: MetadataRoute.Sitemap = dbProducts
    .filter((p: any) => p.id)
    .map((p: any) => {
      let lastMod: Date;
      try {
        lastMod = new Date(p.updatedAt || p.createdAt || Date.now());
        if (isNaN(lastMod.getTime())) lastMod = new Date();
      } catch {
        lastMod = new Date();
      }
      return {
        url: `${baseUrl}/product/${p.id}`,
        lastModified: lastMod,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      };
    });

  // 6. Brands Detail & Category Routes
  const mergedBrands = dbBrands.length > 0 ? dbBrands : brandsData;
  const brandRoutes: MetadataRoute.Sitemap = mergedBrands
    .filter((b: any) => b.slug)
    .map((brand: any) => ({
      url: `${baseUrl}/brands/${brand.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  const brandCategories = [
    "dog",
    "cat",
    "bird",
    "fish",
    "aquatic",
    "small-animal",
    "reptile",
  ];
  const brandCategoryRoutes: MetadataRoute.Sitemap = brandCategories.map(
    (cat) => ({
      url: `${baseUrl}/brands/category/${cat}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })
  );

  // 7. Arrivals Category Routes
  const arrivalCategories = [
    "all",
    "freshwater",
    "saltwater",
    "corals",
    "plants",
    "reptiles",
    "birds",
    "small-animals",
    "dogs",
    "cats",
  ];
  const arrivalCategoryRoutes: MetadataRoute.Sitemap = arrivalCategories.map(
    (cat) => ({
      url: `${baseUrl}/arrivals/${cat}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })
  );

  // 8. Education / Sierra Edu Guide Routes
  const educationRoutes: MetadataRoute.Sitemap = sierraEduData
    .filter((item) => item.slug)
    .map((item) => ({
      url: `${baseUrl}/education/${item.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  // 9. Gallery Category Routes
  const galleryCategories = [
    "store",
    "dog-cat",
    "fish",
    "reptile",
    "bird",
    "small-pet",
  ];
  const galleryCategoryRoutes: MetadataRoute.Sitemap = galleryCategories.map(
    (cat) => ({
      url: `${baseUrl}/gallery/category/${cat}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })
  );

  // 10. In-store & Aquarium Services Routes
  const inStoreServices = servicesData
    .filter((s) => s.slug && s.category === "in-store")
    .map((s) => ({
      url: `${baseUrl}/services/in-store/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  const aquariumServices = servicesData
    .filter(
      (s) =>
        s.slug &&
        s.category === "aquarium" &&
        s.slug !== "about-aqua-jet-water-cleaning-system"
    )
    .map((s) => ({
      url: `${baseUrl}/services/aquarium/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  // 11. Service Areas Local Landing Pages
  const serviceAreaRoutes: MetadataRoute.Sitemap = SERVICE_AREAS.map(
    (area) => ({
      url: `${baseUrl}/service-areas/${area.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })
  );

  // Deduplicate by URL
  const allEntries = [
    ...staticPages,
    ...blogRoutes,
    ...blogCategoryRoutes,
    ...shopCategoryRoutes,
    ...shopSubcategoryRoutes,
    ...productRoutes,
    ...brandRoutes,
    ...brandCategoryRoutes,
    ...arrivalCategoryRoutes,
    ...educationRoutes,
    ...galleryCategoryRoutes,
    ...inStoreServices,
    ...aquariumServices,
    ...serviceAreaRoutes,
  ];

  const uniqueMap = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of allEntries) {
    if (!uniqueMap.has(entry.url)) {
      uniqueMap.set(entry.url, entry);
    }
  }

  return Array.from(uniqueMap.values());
}
