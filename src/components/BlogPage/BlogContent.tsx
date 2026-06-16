"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getStrapiMedia } from "@/utils/api-helper";

type Props = {
  blog: any;
};

const BlogContent = ({ blog }: Props) => {
  if (!blog) return null;

  const { Title, slug, content, image } = blog.attributes;

  const imageUrl = image?.data?.[0]?.attributes?.url
    ? getStrapiMedia(image.data[0].attributes.url)
    : '/images/blog/default-blog.webp';

  const getExcerpt = (blocks: any) => {
    if (!blocks) return "";
    if (typeof blocks === 'string') return blocks.slice(0, 150) + "...";

    const paragraph = blocks.find((b: any) => b.type === 'paragraph');
    if (paragraph && paragraph.children) {
      const text = paragraph.children.map((c: any) => c.text).join("");
      return text.slice(0, 150) + "...";
    }
    return "";
  };

  const excerpt = getExcerpt(content);

  return (
    <Link href={`/blogs/${slug}`}>
      <div className="flex-row md:flex-col xl:w-[650px] md:w-full w-full lg:flex-row xl:justify-around group cursor-pointer">
        <div className="overflow-hidden rounded-lg">
          <Image
            src={imageUrl}
            alt={Title || "Blog Image"}
            className="xl:w-full md:w-full w-full group-hover:scale-110 transition-all ease-in-out duration-1000"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            width="682"
            height="422"
          />
        </div>
        <div className="">
          <p className="text-2xl text-paragraph/95 font-semibold md:my-4 my-3 group-hover:text-white transition-colors duration-300">
            {Title}
          </p>
          <p className="text-paragraph/60 font-normal md:mt-3 md:mb-7 mt-2 mb-5">
            {excerpt}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default BlogContent;

