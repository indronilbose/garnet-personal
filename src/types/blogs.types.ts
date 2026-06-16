export interface CmsBlogImage {
  id: string;
  alt: string;
  url: string;
  name: string;
  image: string;
  caption: string;
}

export interface CmsBlogEntry {
  uid: string;
  date: string;
  title: string;
  category: string;
  __component: string;
  blog_main_image: CmsBlogImage;
  read_more_label: string;
  short_description: string;
}

export interface CmsBlogDetailBanner {
  date: string;
  title: string;
  author: string;
  read_time: string;
  __component: string;
  description: string;
  banner_image: CmsBlogImage | string;
}

export interface CmsBlogPointCard {
  icon: CmsBlogImage | string;
  title: string;
  __component: string;
  description: string;
}

export interface CmsBlogPointSection {
  cards: CmsBlogPointCard[];
  header: string;
  bg_image: CmsBlogImage | string;
  __component: string;
}

export interface CmsBlogFeatureCard {
  icon: string;
  title: string;
  __component: string;
  description: string;
}

export interface CmsBlogTextSection {
  title: string;
  paragraphs: string; // HTML string from CMS
  __component: string;
}

export interface CmsBlogModuleValues {
  blogs_list: CmsBlogEntry[];
  blog_detail_banner?: CmsBlogDetailBanner[];
  blog_point_section?: CmsBlogPointSection[];
  blog_feature_card?: CmsBlogFeatureCard[];
  blog_text_section?: CmsBlogTextSection[];
  blog_text_section_last?: CmsBlogTextSection[];
}

export interface CmsBlogModuleAttributes {
  name: string;
  slug: string;
  moduleTemplateId: string;
  values: CmsBlogModuleValues;
  seo: null | Record<string, unknown>;
  status: string;
  version: number;
  createdAt: string;
  updatedAt: string;
  template: {
    name: string;
    slug: string;
    category: string;
  };
}

export interface CmsBlogModule {
  id: string;
  attributes: CmsBlogModuleAttributes;
}

export interface CmsBlogCollectionResponse {
  data: CmsBlogModule[];
  meta: {
    pagination: {
      total: number;
      page: number;
      pageSize: number;
      pageCount: number;
    };
  };
}

export interface CmsPaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
}

export interface BlogArticle {
  id: string;
  tag: string;
  date: string;
  title: string;
  linkLabel: string;
  href: string;
  image: string;
}

export interface BlogDetailSection {
  title: string;
  paragraphs: string[]; // Parsed from CMS HTML string
}

export interface BlogDetailPointCard {
  title: string;
  description: string;
}

export interface BlogDetailPointSection {
  title: string;
  cards: BlogDetailPointCard[];
  hasBgImage: boolean;
}

export interface BlogDetailPerspectiveCard {
  title: string;
  description: string;
}

export interface BlogDetail {
  seo: {
    title: string;
    description: string;
  };
  banner: {
    image: string;
    title: string;
    description: string;
    metadata: {
      author: string;
      date: string;
      readTime: string;
    };
  };
  introduction: BlogDetailSection | null;
  pointSections: BlogDetailPointSection[];
  featureCards: BlogDetailPerspectiveCard[];
  lastSections: BlogDetailSection[];
}

export interface BlogSeoMeta {
  metaTitle?: string;
  metaDescription?: string;
  shareImage?: string;
  keywords?: string;
}