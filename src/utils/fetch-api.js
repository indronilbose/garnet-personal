import qs from "qs";
import { getStrapiURL, getStrapiMedia, NEXT_PUBLIC_STRAPI_API_TOKEN, NEXT_PUBLIC_STRAPI_API_URL } from "./api-helper";

export async function fetchAPI(path, urlParamsObject = {}, options = {}) {
  try {
    const mergedOptions = {
      next: { revalidate: 60 },
      headers: {
        "Content-Type": "application/json",
      },
      ...options,
    };


    const queryString = qs.stringify(urlParamsObject);
    const requestUrl = `${getStrapiURL(
      `/api${path}${queryString ? `?${queryString}` : ""}`
    )}`;

    // Trigger API call
    const response = await fetch(requestUrl, mergedOptions);
    if (!response.ok) {
      throw new Error(`An error occurred: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error(`Please check if your server is running and you set all the required tokens.`);
  }
}


export async function fetchClientAPI(path, urlParamsObject = {}, options = {}) {
  try {
    const mergedOptions = {
      next: { revalidate: 60 },
      headers: {
        "Content-Type": "application/json",
      },
      ...options,
    };

    const queryString = qs.stringify(urlParamsObject);
    const requestUrl = `${getStrapiMedia(
      `/api${path}${queryString ? `?${queryString}` : ""}`
    )}`;

    const response = await fetch(requestUrl, mergedOptions);
    if (!response.ok) {
      throw new Error(`An error occurred: ${response.statusText}`);
    }
    const data = await response.json();
    // console.log(data, "-----------from api");
    return data;
  } catch (error) {
    console.error(error);
    throw new Error(`Please check if your server is running and you set all the required tokens.`);
  }
}

export async function fetchBlogs() {
  const options = {
    headers: {
      Authorization: `Bearer ${NEXT_PUBLIC_STRAPI_API_TOKEN}`,
    },
  };

  try {
    const url = `${NEXT_PUBLIC_STRAPI_API_URL}/api/blogs?populate=*&publicationState=live&pagination[pageSize]=100`;
    console.log(`[Build] Fetching blogs from: ${url}`);

    const res = await fetch(
      url,
      options
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch blogs: ${res.statusText}`);
    }

    const response = await res.json();
    return response;
  } catch (err) {
    console.error("Error fetching blogs:", err);
    throw err;
  }
}


export async function fetchBlogsBySlug(slug) {
  const options = {
    headers: {
      Authorization: `Bearer ${NEXT_PUBLIC_STRAPI_API_TOKEN}`,
    },
  };

  try {
    const res = await fetch(
      `${NEXT_PUBLIC_STRAPI_API_URL}/api/blogs?populate[seo][populate]=*&populate[image][populate]=*&filters[slug][$eq]=${slug}&publicationState=live`,
      options
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch blog by slug: ${res.statusText}`);
    }

    const response = await res.json();
    return response;
  } catch (err) {
    console.error("Error fetching blog by slug:", err);
    throw err;
  }
}