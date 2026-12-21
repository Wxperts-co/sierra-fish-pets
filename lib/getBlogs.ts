import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/models/Blog";
import defaultBlogs from "@/data/blogs.json";
import type { BlogItem } from "@/components/blogs/BlogCard";

/**
 * Fetches published blog posts from MongoDB (seeding from data/blogs.json if empty),
 * with a safe static JSON fallback if the database is unavailable.
 */
export async function getPublishedBlogs(): Promise<BlogItem[]> {
  try {
    await connectDB();
    const totalCount = await BlogModel.countDocuments();
    if (totalCount === 0 && Array.isArray(defaultBlogs) && defaultBlogs.length > 0) {
      await BlogModel.insertMany(defaultBlogs);
    }

    const blogs = await BlogModel.find({ status: { $ne: "draft" } })
      .sort({ publishedAt: -1 })
      .lean();

    if (blogs.length > 0) {
      return JSON.parse(JSON.stringify(blogs)) as BlogItem[];
    }
  } catch (err) {
    console.warn("getPublishedBlogs DB fallback to static JSON:", err);
  }

  return (defaultBlogs as BlogItem[]).filter((b) => b.status !== "draft");
}
