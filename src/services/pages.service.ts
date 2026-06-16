export interface CmsPageModule {
  id: string;
  name: string;
  slug: string;
  values: {
    text?: string;
    dynamic_zone?: any[];
  };
  status?: string;
}

const CMS_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://cms-node-service.assimilate.co.in";
const CMS_API_TOKEN = process.env.NEXT_PUBLIC_CMS_API_TOKEN;
const CMS_ORG_SLUG = process.env.NEXT_PUBLIC_CMS_ORG_SLUG || "garnet";
const PAGES_TEMPLATE_ID = "pages";

function normalizeSlug(slug: string): string {
  if (!slug) return "home";
  return slug
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "") // remove leading/trailing slashes
    .trim();
}

async function fetchRawPages(): Promise<CmsPageModule[]> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  
  if (CMS_API_TOKEN) {
    headers["x-api-token"] = CMS_API_TOKEN;
  }

  const url = `${CMS_BASE_URL}/api/v1/public-content/${CMS_ORG_SLUG}/entries-by-template?templateId=${PAGES_TEMPLATE_ID}`;

  const response = await fetch(url, {
    headers,
    next: { revalidate: 60 }, // cache for 60 seconds
  });

  if (!response.ok) {
    throw new Error(`[PagesService] Failed to fetch pages: ${response.statusText}`);
  }

  const json = await response.json();
  return Array.isArray(json) ? json : (json.data ?? []);
}

export async function fetchPages(): Promise<CmsPageModule[]> {
  try {
    const entries = await fetchRawPages();
    return entries.filter(
      (e) => (e.status || (e as any).attributes?.status) === "PUBLISHED"
    );
  } catch (error) {
    console.error("[PagesService] Error fetching pages:", error);
    return [];
  }
}

export async function fetchPageBySlug(slug: string): Promise<CmsPageModule | null> {
  try {
    const entries = await fetchRawPages();
    const targetNormalized = normalizeSlug(slug);

    const match = entries.find((e) => {
      const rawSlug = e.slug || (e as any).attributes?.slug || "";
      return normalizeSlug(rawSlug) === targetNormalized;
    });

    if (!match) return null;

    // Normalize CMS item values / attributes mapping if needed
    const values = match.values || (match as any).attributes?.values || {};
    return {
      id: match.id,
      name: match.name || (match as any).attributes?.name || "",
      slug: match.slug || (match as any).attributes?.slug || "",
      values,
      status: match.status || (match as any).attributes?.status || "",
    };
  } catch (error) {
    console.error(`[PagesService] Error fetching page by slug "${slug}":`, error);
    return null;
  }
}
