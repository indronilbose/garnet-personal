"use client";
import React, { useEffect, useState } from 'react'
import BlogContent from './BlogContent'
import BlogRecentPost from './BlogRecentPost'
import { fetchAPI } from '@/utils/fetch-api';
import { NEXT_PUBLIC_STRAPI_API_TOKEN } from '@/utils/api-helper';

type Props = {}

const BlogSection = (props: Props) => {
    const [blogs, setBlogs] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getBlogs = async () => {
            try {
                const token = NEXT_PUBLIC_STRAPI_API_TOKEN;
                const path = `/blogs`;
                const urlParamsObject = {
                    sort: { createdAt: "desc" },
                    populate: "*",
                    pagination: {
                        start: 0,
                        limit: 4,
                    },
                };
                const options = { headers: { Authorization: `Bearer ${token}` } };
                const responseData = await fetchAPI(path, urlParamsObject, options);
                setBlogs(responseData.data);
            } catch (error) {
                console.error("Error fetching blogs for landing page:", error);
            } finally {
                setIsLoading(false);
            }
        };

        getBlogs();
    }, []);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-20 w-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
        );
    }

    const mainBlog = blogs[0];
    const recentBlogs = blogs.slice(1);

    return (
        <div className='flex flex-col xl:flex-row xl:gap-28 md:flex-col md:gap-20 lg:flex'>
            <div>
                {mainBlog && <BlogContent blog={mainBlog} />}
            </div>
            <div className='md:my-2 my-8'>
                <BlogRecentPost blogs={recentBlogs} />
            </div>
        </div>
    )
}

export default BlogSection
