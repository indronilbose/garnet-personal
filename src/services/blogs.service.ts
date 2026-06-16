import type { BlogArticle, BlogDetail, BlogDetailPerspectiveCard, BlogDetailPointSection, BlogDetailSection, CmsBlogDetailBanner, CmsBlogEntry, CmsBlogFeatureCard, CmsBlogImage, CmsBlogModuleValues, CmsBlogPointSection, CmsBlogTextSection } from "@/types/blogs.types";
import { fetchWhitepapers } from "./whitepaper.service";
export interface CmsPublicBlogModule {
  id: string;
  name?: string;
  slug?: string;
  values?: CmsBlogModuleValues;
  attributes?: {
    name?: string;
    slug?: string;
    values?: CmsBlogModuleValues;
  };
  status?: string;
  created_at?: string;
  updated_at?: string;
}

const CMS_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";
const CMS_API_TOKEN = process.env.NEXT_PUBLIC_CMS_API_TOKEN;
const CMS_ORG_SLUG = process.env.NEXT_PUBLIC_CMS_ORG_SLUG || "garnet";
const BLOG_TEMPLATE_ID = "blog-collection";
const FALLBACK_TAG = "BLOG";
const BLOGS_BASE_PATH = "/resources/blogs";
const FALLBACK_BANNER_IMAGE = "/about-us/banner-image.jpg";
function formatBlogDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (isNaN(date.getTime())) return isoDate;

  return date
    .toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .toUpperCase();
}

function htmlToStringArray(html: string): string[] {
  if (!html) return [];
  return html
    .replace(/<br\s*\/?>/gi, "")       // remove <br> tags
    .split(/<\/p>\s*<p[^>]*>/i)        // split on </p><p> boundaries
    .map((s) => s.replace(/<[^>]+>/g, "").trim()) // strip remaining tags
    .filter(Boolean);                   // remove empty strings
}

function resolveCmsImageUrl(
  image: CmsBlogImage | string | undefined | null,
  fallback: string = ""
): string {
  if (!image) return fallback;
  if (typeof image === "string") return image || fallback;
  return image.url || image.image || fallback;
}

function transformBlogEntry(entry: CmsBlogEntry, slug: string): BlogArticle {
  return {
    id: slug,
    tag: entry.category?.trim() || FALLBACK_TAG,
    date: formatBlogDate(entry.date),
    title: entry.title,
    linkLabel: entry.read_more_label || "Read More",
    href: `${BLOGS_BASE_PATH}/${slug}`,
    image: entry.blog_main_image?.url || "",
  };
}

function transformTextSection(section: CmsBlogTextSection): BlogDetailSection {
  return {
    title: section.title,
    paragraphs: htmlToStringArray(section.paragraphs),
  };
}

function transformPointSection(section: CmsBlogPointSection): BlogDetailPointSection {
  return {
    title: section.header,
    hasBgImage: Boolean(
      section.bg_image &&
      typeof section.bg_image !== "string" &&
      section.bg_image.url
    ),
    cards: (section.cards ?? []).map((card) => ({
      title: card.title,
      description: card.description,
    })),
  };
}

function transformFeatureCard(card: CmsBlogFeatureCard): BlogDetailPerspectiveCard {
  return {
    title: card.title,
    description: card.description,
  };
}

async function fetchRawBlogModules(): Promise<CmsPublicBlogModule[]> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (CMS_API_TOKEN) {
    headers["x-api-token"] = CMS_API_TOKEN;
  }

  const response = await fetch(
    `${CMS_BASE_URL}/api/v1/public-content/${CMS_ORG_SLUG}/entries-by-template?templateId=${BLOG_TEMPLATE_ID}`,
    {
      headers,
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch blog modules: ${response.statusText}`);
  }

  const json = await response.json();
  return Array.isArray(json) ? json : (json.data ?? []);
}

export async function fetchBlogArticles(): Promise<BlogArticle[]> {
  try {
    const modules = await fetchRawBlogModules();

    const articles: BlogArticle[] = modules
      .flatMap((module) => {
        const slug = module.attributes?.slug || module.slug;
        const values = module.attributes?.values || module.values;
        if (!slug || !values) return [];

        return (values.blogs_list ?? []).map((entry) =>
          transformBlogEntry(entry, slug)
        );
      });

    return articles.sort((b, a) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return dateB - dateA;
    });
  } catch (error) {
    console.error("[BlogsService] Error fetching blog articles:", error);
    return [];
  }
}

export async function fetchBlogBySlug(slug: string): Promise<BlogDetail | null> {
  try {
    const modules = await fetchRawBlogModules();

    // Find the module whose slug matches the requested slug (check both locations)
    const matched = modules.find((module) => {
      const s = module.attributes?.slug || module.slug;
      return s === slug;
    });

    if (!matched) return null;

    const values = matched.attributes?.values || matched.values;
    if (!values) return null;
    const bannerRaw: CmsBlogDetailBanner | undefined = values.blog_detail_banner?.[0];
    const listEntry: CmsBlogEntry | undefined = values.blogs_list?.[0];

    if (!bannerRaw && !listEntry) return null;

    let bannerImage: string;
    let banner: BlogDetail["banner"];

    if (bannerRaw) {
      bannerImage = resolveCmsImageUrl(bannerRaw.banner_image, FALLBACK_BANNER_IMAGE);
      banner = {
        image: bannerImage,
        title: bannerRaw.title,
        description: bannerRaw.description,
        metadata: {
          author: bannerRaw.author,
          date: formatBlogDate(bannerRaw.date),
          readTime: bannerRaw.read_time,
        },
      };
    } else {
      bannerImage = resolveCmsImageUrl(listEntry!.blog_main_image, FALLBACK_BANNER_IMAGE);
      banner = {
        image: bannerImage,
        title: listEntry!.title,
        description: listEntry!.short_description || "",
        metadata: {
          author: "Garnet Team",
          date: formatBlogDate(listEntry!.date),
          readTime: "",
        },
      };
    }

    const introRaw: CmsBlogTextSection | undefined = values.blog_text_section?.[0];
    const introduction: BlogDetailSection | null = introRaw
      ? transformTextSection(introRaw)
      : null;

    const pointSections: BlogDetailPointSection[] = (
      values.blog_point_section ?? []
    ).map(transformPointSection);

    const featureCards: BlogDetailPerspectiveCard[] = (
      values.blog_feature_card ?? []
    ).map(transformFeatureCard);

    const lastSections: BlogDetailSection[] = (
      values.blog_text_section_last ?? []
    ).map(transformTextSection);

    const seo: BlogDetail["seo"] = {
      title: banner.title,
      description: banner.description,
    };

    return {
      seo,
      banner,
      introduction,
      pointSections,
      featureCards,
      lastSections,
    };
  } catch (error) {
    console.error(`[BlogsService] Error fetching blog by slug "${slug}":`, error);
    return null;
  }
}

export async function fetchLatestInsights(): Promise<BlogArticle[]> {
  try {
    const [blogs, whitepapers] = await Promise.all([
      fetchBlogArticles(),
      fetchWhitepapers(),
    ]);

    // Map whitepapers to match BlogArticle structure
    const mappedWhitepapers = whitepapers.map((wp) => ({
      id: wp.slug,
      tag: "WHITE PAPER",
      date: wp.date,
      title: wp.title,
      linkLabel: wp.linkLabel,
      href: wp.href,
      image: wp.image,
    }));

    const combined = [...blogs, ...mappedWhitepapers];

    // Sort by date descending (latest first)
    combined.sort((b, a) => new Date(a.date).getTime() - new Date(b.date).getTime());

    // Return the latest 3
    return combined.slice(0, 3);
  } catch (error) {
    console.error("[BlogsService] Error fetching combined latest insights:", error);
    return [];
  }
}