export function getStrapiURL(path = '') {
  return `${NEXT_PUBLIC_STRAPI_API_URL}${path}`;
}

export function getStrapiMedia(url) {
  if (url == null) {
    return null;
  }

  // Return the full URL if the media is hosted on an external provider
  if (url.startsWith('http') || url.startsWith('//')) {
    return url;
  }

  // Otherwise prepend the URL path with the Strapi URL
  return `${getStrapiURL()}${url}`;
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

export const fetchPageSectionData = async (path) => {
  try {
    const response = await fetch(`${NEXT_PUBLIC_STRAPI_API_URL}/api/grid-card-sections?populate[Card][populate]=icon+&filters[pagePath][$eq]=${path}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching page section data", error);
    return null;
  }
};

export const serviceProviderSectionData = async (path) => {
  try {
    const response = await fetch(`${NEXT_PUBLIC_STRAPI_API_URL}/api/service-provider-sections?populate[Card][populate]=icon+&filters[pagePath][$eq]=${path}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching page section data", error);
    return null;
  }
};

export const featuresSectionData = async (path) => {
  try {
    const response = await fetch(`${NEXT_PUBLIC_STRAPI_API_URL}/api/feature-sections?populate[Card][populate]=icon+&filters[pagePath][$eq]=${path}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching page section data", error);
    return null;
  }
};



export const NEXT_PUBLIC_STRAPI_API_TOKEN = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN || '42111233836ede01551b7fb3d98cbf51f6e2b7caa958d64711e7b2b3a4519b769173d15e7c371eaffd8899842e52c9aa700ed980e48413ae61a90e5479f197d235a0b700959f6bd19398df88620136d9315910c3ff21e77133a059847a6ba9ca81369080b8d9ed6d5b471086a3aa39bb469b53949703916fea74de167c9b636a'
export const NEXT_PUBLIC_PAGE_LIMIT = 100
export const NEXT_PUBLIC_STRAPI_FORM_SUBMISSION_TOKEN = process.env.NEXT_PUBLIC_STRAPI_FORM_SUBMISSION_TOKEN || 'your-form-submission-token'
const isProd = process.env.NODE_ENV === 'production';
const envApiUrl = process.env.NEXT_PUBLIC_STRAPI_API_URL;

export const NEXT_PUBLIC_STRAPI_API_URL =
  (isProd && (!envApiUrl || envApiUrl.includes('localhost')))
    ? 'https://api-service.assimilatetechnologies.com'
    : (envApiUrl || 'https://api-service.assimilatetechnologies.com');
// export const NEXT_PUBLIC_STRAPI_API_URL = 'http://127.0.0.1:1337'
