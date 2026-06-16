export interface CmsWhitepaperImage {
  id: string;
  alt: string;
  url: string;
  name: string;
  image: string;
  caption: string;
}

export interface CmsWhitepaperValues {
  date: string;
  slug: string;
  title: string;
  pdf_file: CmsWhitepaperImage;
  cover_image: CmsWhitepaperImage;
  description: string;
  banner_image: CmsWhitepaperImage;
}

export interface CmsWhitepaperAttributes {
  name: string;
  slug: string;
  moduleTemplateId: string;
  values: CmsWhitepaperValues;
  seo: null | Record<string, unknown>;
  status: string;
  version: number;
  createdBy: null;
  createdAt: string;
  updatedAt: string;
  template: {
    name: string;
    slug: string;
    category: string;
  };
}

export interface CmsWhitepaperEntry {
  id: string;
  attributes: CmsWhitepaperAttributes;
}

export interface CmsWhitepaperResponse {
  data: CmsWhitepaperEntry[];
  meta: {
    pagination: {
      total: number;
      page: number;
      pageSize: number;
      pageCount: number;
    };
  };
}

export interface WhitepaperArticle {
  id: string;
  slug: string;
  tag: string;
  date: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  image: string;
  pdfUrl: string;
  bannerImage: string;
}


export interface WhitepaperDetail {
  slug: string;
  title: string;
  description: string;
  bannerImage: string;
  coverImage: string;
  pdfUrl: string;
  date: string;
  seo: {
    title: string;
    description: string;
  };
}
