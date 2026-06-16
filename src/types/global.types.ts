// ─── Shared ────────────────────────────────────────────────────────────────

export interface CmsMediaFile {
  id: string;
  alt: string;
  url: string;
  name: string;
  image: string;
  caption: string;
}

// ─── Megamenu ──────────────────────────────────────────────────────────────

export interface CmsMegamenuItem {
  __component: "megamenuitem";
  icon: CmsMediaFile;
  name: string;
  path: string;
  description: string;
  megamenutitle: string;
}

// ─── Header Menu Items ─────────────────────────────────────────────────────

export interface CmsMenuLink {
  __component: "links";
  name: string;
  path: string;
  boolean: boolean; // true = has megamenu
  megamenu: CmsMegamenuItem[];
}

// ─── Footer ────────────────────────────────────────────────────────────────

export interface CmsFooterLink {
  __component: "links";
  name: string;
  path: string;
  boolean: boolean;
  megamenu: never[];
}

export interface CmsFooterColumn {
  __component: "footer";
  columns: string; // heading
  links: CmsFooterLink[];
}

export interface CmsLegalLink {
  __component: "legallinks";
  href: string;
  label: string;
}

export interface CmsSocialLink {
  __component: "sociallink";
  url: string;
  enumeration: "instagram" | "twitter" | "linkedin";
}

export interface CmsFooterData {
  __component: "footer";
  logo: CmsMediaFile;
  columns: CmsFooterColumn[];
  copyright: string;
  legallinks: CmsLegalLink[];
  sociallink: CmsSocialLink[];
  description: string;
}

// ─── Header Data ───────────────────────────────────────────────────────────

export interface CmsHeaderData {
  __component: "footer"; // CMS uses "footer" component label even for header
  logo: CmsMediaFile;
  menuitems: CmsMenuLink[];
}

// ─── Global API Response ───────────────────────────────────────────────────

export interface CmsGlobalValues {
  footer: CmsFooterData[];
  header: CmsHeaderData[];
}

export interface CmsGlobalAttributes {
  name: string;
  slug: string;
  moduleTemplateId: string;
  values: CmsGlobalValues;
  seo: null | object;
  status: string;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface CmsGlobalEntry {
  id: string;
  attributes?: CmsGlobalAttributes;
  values?: CmsGlobalValues;
  name?: string;
  slug?: string;
}

export interface CmsGlobalApiResponse {
  data: CmsGlobalEntry[];
  meta: {
    pagination: {
      total: number;
      page: number;
      pageSize: number;
      pageCount: number;
    };
  };
}

// ─── Transformed / normalised types used by components ────────────────────

export interface NavChild {
  label: string;
  description: string;
  href: string;
  iconName: string; // filename from CMS e.g. "garnet-icon.svg"
  megaMenuTitle: string;
}

export interface NavLink {
  label: string;
  href: string;
  isMegaMenu: boolean;
  megaMenuTitle?: string;
  children?: NavChild[];
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface GlobalData {
  header: {
    logoUrl: string;
    logoAlt: string;
    navLinks: NavLink[];
  };
  footer: {
    logoUrl: string;
    logoAlt: string;
    columns: FooterColumn[];
    copyright: string;
    legalLinks: { href: string; label: string }[];
    socialLinks: { url: string; platform: "instagram" | "twitter" | "linkedin" }[];
  };
}
