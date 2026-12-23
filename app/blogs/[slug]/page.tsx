import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, User, Sparkles } from "lucide-react";
import { getPublishedBlogs } from "@/lib/getBlogs";
import BlogSidebar from "@/components/blogs/BlogSidebar";
import BlogComments from "@/components/blogs/BlogComments";
import BlogHero from "@/components/blogs/BlogHero";
import BlogContentRenderer from "@/components/blogs/BlogContentRenderer";
import { buildInnerPageSchema } from "@/lib/pageSchema";

export const dynamic = "force-dynamic";

interface BlogPostProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getPublishedBlogs();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Blog Post Not Found | Sierra Fish & Pets",
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.sierrafishandpets.com";
  const canonicalUrl = `${baseUrl}/blogs/${post.slug}`;
  const rawTitle = post.seo?.title || post.title;
  const brandSuffix = " | Sierra Fish & Pets";
  let title = rawTitle.includes("Sierra Fish") ? rawTitle : `${rawTitle}${brandSuffix}`;
  if (title.length > 60) {
    title = rawTitle.length <= 60 ? rawTitle : `${rawTitle.slice(0, 57)}...`;
  }
  const rawDesc = post.seo?.description || post.excerpt || "";
  const description = rawDesc.length <= 155 ? rawDesc : `${rawDesc.slice(0, 152)}...`;
  const keywords = post.seo?.keywords && post.seo.keywords.length > 0 ? post.seo.keywords : post.tags;
  const fullImageUrl = post.coverImage
    ? (post.coverImage.startsWith("http") ? post.coverImage : `${baseUrl}${post.coverImage}`)
    : undefined;

  const ogTitle = post.seo?.ogTitle || title;
  const ogDescription = post.seo?.ogDescription || description;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.author],
      tags: post.tags,
      images: fullImageUrl
        ? [
            {
              url: fullImageUrl,
              alt: post.thumbnailAlt || post.title,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: fullImageUrl ? [fullImageUrl] : [],
    },
  };
}

export default async function BlogPostDetailPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const posts = await getPublishedBlogs();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Find adjacent posts for navigation
  const currentIndex = posts.findIndex((p) => p.id === post.id);
  const prevPost = currentIndex > 0 ? posts[currentIndex - 1] : null;
  const nextPost = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;

  // Format category name for tag layout
  const categoryHeader = [post.category, ...post.tags.slice(0, 2)].join(", ").toUpperCase();

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.sierrafishandpets.com";
  const canonicalUrl = `${baseUrl}/blogs/${post.slug}`;
  const fullImageUrl = post.coverImage
    ? (post.coverImage.startsWith("http") ? post.coverImage : `${baseUrl}${post.coverImage}`)
    : `${baseUrl}/images/blogs/responsible-pet-parent-guide.jpg`;

  // Schema.org BlogPosting Structured Data
  const jsonLd = post.schema || {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    "headline": post.title,
    "description": post.seo?.description || post.excerpt,
    "image": [fullImageUrl],
    "datePublished": post.publishedAt,
    "dateModified": post.updatedAt || post.publishedAt,
    "author": {
      "@type": "Person",
      "name": post.author,
      "jobTitle": post.authorRole || "Author",
      "url": `${baseUrl}/about`,
    },
    "publisher": {
      "@type": "Organization",
      "name": "Sierra Fish & Pets",
      "url": baseUrl,
      "logo": {
        "@type": "ImageObject",
        "url": `${baseUrl}/images/logo/sierra-logo.png`,
      },
    },
    "articleSection": post.category,
    "keywords": post.seo?.keywords && post.seo.keywords.length > 0 ? post.seo.keywords.join(", ") : post.tags.join(", "),
    "wordCount": post.content ? post.content.split(/\s+/).length : undefined,
    "timeRequired": post.readingTime ? `PT${post.readingTime}M` : undefined,
    ...(post.semanticKeynotes && post.semanticKeynotes.length > 0 && {
      "about": post.semanticKeynotes.map((kn) => ({
        "@type": "Thing",
        "name": kn.title,
        "description": kn.description,
      })),
    }),
    ...(post.nerTags?.productOrService && post.nerTags.productOrService.length > 0 && {
      "mentions": post.nerTags.productOrService.map((item) => ({
        "@type": "Thing",
        "name": item,
      })),
    }),
  };

  const pageSchema = buildInnerPageSchema({
    url: canonicalUrl,
    name: post.title,
    description: post.seo?.description || post.excerpt,
    pageType: "WebPage",
    breadcrumbs: [
      { name: "Home", item: baseUrl },
      { name: "Blog", item: `${baseUrl}/blogs` },
      { name: post.title, item: canonicalUrl },
    ],
    abstract: post.seo?.description || post.excerpt,
    keywords:
      post.seo?.keywords && post.seo.keywords.length > 0
        ? post.seo.keywords
        : post.tags,
    about:
      post.semanticKeynotes && post.semanticKeynotes.length > 0
        ? post.semanticKeynotes.map((kn) => ({
            "@type": "Thing",
            name: kn.title,
            description: kn.description,
          }))
        : [
            {
              "@type": "Thing",
              name: post.title,
              description: post.excerpt,
            },
          ],
    definedTerms: [
      post.category,
      ...post.tags.slice(0, 5),
      "Pet Care Article",
      "Sierra Fish & Pets Blog",
    ],
    extraMentions: (post.nerTags?.productOrService || []).map((item) => ({
      "@type": "Thing",
      name: item,
    })),
  });

  return (
    <main className="min-h-screen bg-slate-50 pb-24 text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <BlogHero
        title="Blog Details"
        subtitle={`Expert pet care advice | By: ${post.author} | ${post.readingTime} min read`}
        image="/images/banner/shophero3.png"
        breadcrumbs={[
          {
            label: "Home",
            href: "/",
          },
          {
            label: "Blog",
            href: "/blogs",
          },
          {
            label: post.title,
          },
        ]}
      />
      <div className="container mx-auto px-4 max-w-6xl py-12">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:text-[#005AA9] hover:border-[#005AA9] transition-all shadow-sm"
          >
            <ArrowLeft size={14} />
            Back to Articles
          </Link>
        </div>

        {/* Two-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-4">
            <BlogSidebar posts={posts} />
          </div>

          {/* Detailed Content */}
          <article className="lg:col-span-8 min-w-0 space-y-6">
            {/* Cover Image */}
            <div className="relative w-full aspect-[1.7] overflow-hidden rounded-2xl bg-slate-100 border border-slate-100 shadow-sm group">
              <Image
                src={post.coverImage}
                alt={post.thumbnailAlt || post.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 750px"
              />
              {/* Overlay with Author & Read Time */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs md:text-sm font-bold z-10">
                <span className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15 shadow-sm">
                  <User size={14} className="text-white/80 shrink-0" />
                  <span>By {post.author}</span>
                </span>
                <span className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15 shadow-sm shrink-0">
                  <Clock size={14} className="text-white/80 shrink-0" />
                  <span>{post.readingTime || 5} min read</span>
                </span>
              </div>
            </div>

            {/* Front-Loaded AEO Direct Answer Snippet Section */}
            {(post.frontLoadedAeoDirectAnswerSnippet || (post as any)["FRONT-LOADED AEO DIRECT ANSWER SNIPPET"]) && (() => {
              const snippet = post.frontLoadedAeoDirectAnswerSnippet || (post as any)["FRONT-LOADED AEO DIRECT ANSWER SNIPPET"];
              return (
                <section className="bg-gradient-to-br from-blue-50/70 via-white to-slate-50 border border-blue-100/90 rounded-2xl p-4 md:p-5 shadow-xs relative overflow-hidden">
                  <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#005AA9]" />
                  
                  <h2 className="text-base md:text-xl font-bold text-slate-900 mb-1 tracking-tight leading-snug">
                    {snippet.title}
                  </h2>
                  <p className="text-slate-600 text-sm md:text-sm italic leading-relaxed font-medium">
                    {snippet.content}
                  </p>
                </section>
              );
            })()}

            {/* Formatted body contents with Drop Caps and Specialist blockquotes */}
            <div className="prose max-w-none text-slate-600 font-medium leading-relaxed">
              <BlogContentRenderer content={post.content} specialistQuote={post.specialistQuote} />
            </div>

            

            {/* Footer Tags & Mockup Share links */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-extrabold text-slate-400">
                <span className="uppercase tracking-widest">Tags:</span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blogs?tag=${encodeURIComponent(tag)}`}
                    className="px-3 py-1.5 border border-slate-200 text-slate-500 rounded hover:bg-slate-100 transition-colors uppercase font-extrabold"
                  >
                    {tag}
                  </Link>
                ))}
              </div>

              
            </div>

          

            {/* Interactive/Mockup Comments Thread */}
            {/* <BlogComments postCategory={post.categorySlug} /> */}

          </article>
        </div>
      </div>
    </main>
  );
}

// Generate static routes for all posts
export async function generateStaticParams() {
  const posts = await getPublishedBlogs();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}
