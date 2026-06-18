import type { MetadataRoute } from 'next'
import { fetchWhitepapers } from '@/services/whitepaper.service'
import { fetchBlogArticles } from '@/services/blogs.service'

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

    const baseUrl = "https://garnet.security";

    // Fetch dynamic routes from CMS
    const [whitepapers, blogArticles] = await Promise.all([
        fetchWhitepapers().catch(() => []),
        fetchBlogArticles().catch(() => []),
    ]);

    const whitepaperRoutes: MetadataRoute.Sitemap = whitepapers.map((wp) => ({
        url: `${baseUrl}/resources/white-papers/${wp.slug}/`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    const blogRoutes: MetadataRoute.Sitemap = blogArticles.map((blog) => ({
        url: `${baseUrl}/resources/blogs/${blog.id}/`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
    }));

    return [
        // Home
        {
            url: `${baseUrl}/`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },

        // Why Converged Identity
        {
            url: `${baseUrl}/why-converged-identity/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.9,
        },

        // Platforms
        {
            url: `${baseUrl}/platforms/ai-agents/`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/platforms/cloud-computing/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/platforms/on-prem/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/platforms/ot-iot/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },

        // Products
        {
            url: `${baseUrl}/products/epm/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/products/iam/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/products/iga/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/products/itdr-ispm/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/products/mfa/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/products/pam/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/products/secret-management/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/products/sso/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },

        // Industries
        {
            url: `${baseUrl}/industry/bfsi/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/industry/govt/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/industry/healthcare/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/industry/manufacturing/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },

        // Compliances
        {
            url: `${baseUrl}/compliances/garnet-dora/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.9,
        },

        // Resources
        {
            url: `${baseUrl}/resources/blogs/`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        // {
        //     url: `${baseUrl}/resources/case-studies/`,
        //     lastModified: new Date(),
        //     changeFrequency: 'monthly',
        //     priority: 0.7,
        // },
        {
            url: `${baseUrl}/resources/white-papers/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        },

        // About Us
        {
            url: `${baseUrl}/about-us/company-overview/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/about-us/board-of-infinity/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/about-us/career/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        },

        // Events
        {
            url: `${baseUrl}/events/`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.7,
        },

        // Contact Us
        {
            url: `${baseUrl}/contact-us/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.9,
        },

        // Request Demo
        {
            url: `${baseUrl}/request-demo/`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.9,
        },

        // Legal
        {
            url: `${baseUrl}/legal/privacy-policy/`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/legal/terms/`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.4,
        },
    ]
}