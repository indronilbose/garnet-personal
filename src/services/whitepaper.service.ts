import type {
  CmsWhitepaperEntry,
  CmsWhitepaperResponse,
  WhitepaperArticle,
  WhitepaperDetail,
} from "@/types/whitepaper.types";

export interface CmsPublicWhitepaperEntry extends CmsWhitepaperEntry {
  slug?: string;
  status?: string;
  values?: any;
}

const CMS_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://cms-node-service.assimilate.co.in";
const CMS_API_TOKEN = process.env.NEXT_PUBLIC_CMS_API_TOKEN;
const WHITEPAPER_TEMPLATE_ID = "white-paper";

function formatWhitepaperDate(isoDate: string): string {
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

const CMS_ORG_SLUG = process.env.NEXT_PUBLIC_CMS_ORG_SLUG || "garnet";

async function fetchRawWhitepapers(): Promise<CmsPublicWhitepaperEntry[]> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (CMS_API_TOKEN) {
    headers["x-api-token"] = CMS_API_TOKEN;
  }

  const response = await fetch(
    `${CMS_BASE_URL}/api/v1/public-content/${CMS_ORG_SLUG}/entries-by-template?templateId=${WHITEPAPER_TEMPLATE_ID}`,
    {
      headers,
      // ISR: revalidate every 60s on server runtime; pre-built at build time on static export.
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch whitepapers: ${response.statusText}`);
  }

  const json = await response.json();
  return Array.isArray(json) ? json : (json.data ?? []);
}

export async function fetchWhitepapers(): Promise<WhitepaperArticle[]> {
  try {
    const entries = await fetchRawWhitepapers();

    return entries
      .filter((e) => {
        const status = e.attributes?.status || e.status;
        return status === "PUBLISHED";
      })
      .map((e): WhitepaperArticle | null => {
        const slug = e.attributes?.slug || e.slug;
        const values = e.attributes?.values || e.values;
        if (!slug || !values) return null;


        const shortTitle = values.title ? values.title.split(':')[0].trim() : "";

        return {
          id: e.id,
          slug,
          tag: "WHITE PAPER",
          date: formatWhitepaperDate(values.date),
          title: shortTitle,
          description: values.description,
          linkLabel: "Download Whitepaper",
          href: `/resources/white-papers/${slug}`,
          image: values.cover_image?.url || "",
          pdfUrl: values.pdf_file?.url || "",
          bannerImage: values.banner_image?.url || "",
        };
      })
      .filter((e): e is WhitepaperArticle => e !== null)
      .sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
      );
  } catch (error) {
    console.error("[WhitepaperService] Error fetching whitepapers:", error);
    return [];
  }
}

/**
 * Fetches a single whitepaper by its slug and transforms it into a
 * normalized WhitepaperDetail object suitable for the detail page.
 */
export async function fetchWhitepaperBySlug(
  slug: string
): Promise<WhitepaperDetail | null> {
  try {
    const entries = await fetchRawWhitepapers();
    const entry = entries.find((e) => {
      const s = e.attributes?.slug || e.slug;
      return s === slug;
    });

    if (!entry) return null;

    const values = entry.attributes?.values || entry.values;
    if (!values) return null;

    return {
      slug,
      title: values.title,
      description: values.description,
      bannerImage:
        values.banner_image?.url || "/about-us/banner-image.jpg",
      coverImage: values.cover_image?.url || "",
      pdfUrl: values.pdf_file?.url || "",
      date: formatWhitepaperDate(values.date),
      seo: {
        title: values.title,
        description: values.description,
      },
    };
  } catch (error) {
    console.error(
      `[WhitepaperService] Error fetching whitepaper by slug "${slug}":`,
      error
    );
    return null;
  }
}
