"use client"
import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import "react-multi-carousel/lib/styles.css";
import CardForRelated from "../CardForRelated";

import { fetchAPI } from "@/utils/fetch-api";
import { NEXT_PUBLIC_STRAPI_API_TOKEN, getStrapiMedia } from "@/utils/api-helper";
import Container from "@/components/Container/Container";


const BlogCardRelated: React.FC = () => {

  const [data, setData] = useState<any[]>([]);
  const [isLoading, setLoading] = useState(true);


  const fetchData = useCallback(async (start: number, limit: number) => {
    setLoading(true);
    try {

      const token = NEXT_PUBLIC_STRAPI_API_TOKEN;
      const path = `/blogs`;
      const urlParamsObject = {
        sort: { createdAt: "desc" },
        populate: "*",
        pagination: {
          start: start,
          limit: limit,


        },
      };
      const options = { headers: { Authorization: `Bearer ${token}` } };
      const responseData = await fetchAPI(path, urlParamsObject, options);

      if (start === 0) {
        setData(responseData.data);
      } else {
        setData((prevData: any) => [...prevData, ...responseData.data]);
      }
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(0, Number(process.env.NEXT_PUBLIC_PAGE_LIMIT) || 10);
  }, [fetchData]);

  return (

    <Container>
      <div className="md:mt-10 mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">

        {data.slice(0, 3).map((card) => {
          const imageData = card.attributes.image?.data;
          const imageUrl = getStrapiMedia(
            Array.isArray(imageData)
              ? imageData[0]?.attributes?.url
              : imageData?.attributes?.url
          ) || "/images/blog/default-blog.webp";

          // Extract a clean string from blocks content if it's an array
          const extractText = (blocks: any[]): string => {
            return blocks
              .map((block: any) =>
                block.children?.map((child: any) => child.text).join("")
              )
              .join(" ")
              .replace(/[#*`_~]/g, "") // Remove common markdown symbols
              .trim();
          };

          const contentSnippet = Array.isArray(card.attributes.content)
            ? extractText(card.attributes.content).slice(0, 100) + "..."
            : card.attributes.content?.replace(/[#*`_~]/g, "").slice(0, 100) + "...";

          return (
            <Link href={`/blogs/${card.attributes.slug}`} key={card.id}>
              <div className="mb-4 text-white md:mb-6 lg:mb-8 cursor-pointer">
                <CardForRelated
                  id={card.id}
                  title={card.attributes.title || card.attributes.Title}
                  content={contentSnippet}
                  image={imageUrl}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </Container>
  );
};

export default BlogCardRelated;
