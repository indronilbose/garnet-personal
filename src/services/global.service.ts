import type {
  CmsGlobalApiResponse,
  CmsGlobalValues,
  CmsMenuLink,
  CmsFooterColumn,
  NavLink,
  NavChild,
  FooterColumn,
  GlobalData,
} from "@/types/global.types";

const CMS_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://cms-node-service.assimilate.co.in";
const CMS_API_TOKEN = process.env.NEXT_PUBLIC_CMS_API_TOKEN;
const CMS_ORG_SLUG = process.env.NEXT_PUBLIC_CMS_ORG_SLUG || "garnet";

const GLOBAL_TEMPLATE_SLUG = "global";

// ─── Icon filename → local icon name mapping ──────────────────────────────
// Maps the CMS icon filename to the icon key used in Header.tsx
function resolveIconName(iconFilename: string): string {
  const map: Record<string, string> = {
    "garnet-icon.svg": "GarnetIcon",
    "mm-bfsi-icon.svg": "BFSI_Icon",
    "mm-emp-icon.svg": "EMP_Icon",
    "mm-govt-icon.svg": "Govt_Icon",
    "mm-hc-icon.svg": "HC_Icon",
    "mm-iam-icon.svg": "IAM_Icon",
    "mm-ind-mgf-icon.svg": "IndMgf_Icon",
    "mm-itdr-icon.svg": "ITDR_Icon",
    "mm-ites-icon.svg": "ITES_Icon",
    "mm-mfa-icon.svg": "MFA_Icon",
    "mm-pam-icon.svg": "PAM_Icon",
    "mm-resource-icon.svg": "Resource_Icon",
    "mm-sm-icon.svg": "SM_Icon",
    "mm-sso-icon.svg": "SSO_Icon",
    "mm-user-icon.svg": "User_Icon",
  };
  return map[iconFilename] ?? "GarnetIcon";
}

// ─── Transform CMS menu items → NavLink[] ────────────────────────────────
function transformMenuItems(items: CmsMenuLink[]): NavLink[] {
  return items.map((item) => {
    const hasMega = item.boolean && item.megamenu.length > 0;

    if (hasMega) {
      const children: NavChild[] = item.megamenu.map((m) => ({
        label: m.name,
        description: m.description ?? "",
        href: m.path,
        iconName: resolveIconName(m.icon?.name ?? ""),
        megaMenuTitle: m.megamenutitle ?? item.name,
      }));

      // Use megaMenuTitle from first child (they share the same title)
      const megaMenuTitle = children[0]?.megaMenuTitle || item.name;

      return {
        label: item.name,
        href: item.path,
        isMegaMenu: true,
        megaMenuTitle,
        children,
      } satisfies NavLink;
    }

    return {
      label: item.name,
      href: item.path,
      isMegaMenu: false,
    } satisfies NavLink;
  });
}

// ─── Transform CMS footer columns → FooterColumn[] ───────────────────────
function transformFooterColumns(columns: CmsFooterColumn[]): FooterColumn[] {
  return columns.map((col) => ({
    heading: col.columns,
    links: col.links.map((l) => ({ label: l.name, href: l.path })),
  }));
}

// ─── Fetch raw global values from CMS ────────────────────────────────────
async function fetchGlobalValues(): Promise<CmsGlobalValues | null> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (CMS_API_TOKEN) {
    headers["x-api-token"] = CMS_API_TOKEN;
  }

  const url = `${CMS_BASE_URL}/api/v1/public-content/${CMS_ORG_SLUG}/entries-by-template?templateId=${GLOBAL_TEMPLATE_SLUG}`;

  const response = await fetch(url, {
    headers,
    next: { revalidate: 300 }, // cache for 5 minutes
  });

  if (!response.ok) {
    throw new Error(
      `[GlobalService] Failed to fetch global data: ${response.statusText}`
    );
  }

  const json: CmsGlobalApiResponse = await response.json();
  const entry = json?.data?.[0];
  return entry?.values ?? entry?.attributes?.values ?? null;
}

// ─── Public API ──────────────────────────────────────────────────────────
export async function fetchGlobalData(): Promise<GlobalData | null> {
  try {
    const values = await fetchGlobalValues();
    if (!values) return null;

    const footerRaw = values.footer?.[0];
    const headerRaw = values.header?.[0];

    if (!footerRaw || !headerRaw) return null;

    return {
      header: {
        logoUrl: headerRaw.logo?.url ?? "",
        logoAlt: headerRaw.logo?.alt || "Garnet logo",
        navLinks: transformMenuItems(headerRaw.menuitems ?? []),
      },
      footer: {
        logoUrl: footerRaw.logo?.url ?? "",
        logoAlt: footerRaw.logo?.alt || "Garnet logo",
        columns: transformFooterColumns(footerRaw.columns ?? []),
        copyright: footerRaw.copyright ?? "Garnet All rights reserved.",
        legalLinks: (footerRaw.legallinks ?? []).map((l) => ({
          href: l.href,
          label: l.label,
        })),
        socialLinks: (footerRaw.sociallink ?? []).map((s) => ({
          url: s.url,
          platform: s.enumeration,
        })),
      },
    };
  } catch (error) {
    console.error("[GlobalService] Error fetching global data:", error);
    return null;
  }
}
