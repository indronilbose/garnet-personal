import React from "react";
import { BLOG } from "@/utils/image-imports";
import Image from "next/image";
import Link from "next/link";
import { getStrapiMedia } from "@/utils/api-helper";

type Props = {
  blogs: any[];
};

const BlogRecentPost = ({ blogs }: Props) => {
  return (
    <>
      <div className="bg-fourthbg md:p-3 p-3 text-paragraph w-full rounded-lg">
        <p className="text-paragraph text-xl border-b-2 border-white/10 mb-3 md:py-3 font-semibold">
          Recent Post
        </p>
        <div>
          {blogs.map((post: any, index: number) => {
            const { Title, slug, createdAt, Publish, image } = post.attributes;
            const imageUrl = image?.data?.[0]?.attributes?.url
              ? getStrapiMedia(image.data[0].attributes.url)
              : '/images/blog/default-blog.webp';

            const date = Publish || createdAt;
            const formattedDate = new Date(date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            });

            return (
              <Link href={`/blogs/${slug}`} key={post.id}>
                <div className="md:flex flex gap-5 my-5 group cursor-pointer">
                  <div className="shrink-0 overflow-hidden rounded">
                    <Image
                      src={imageUrl}
                      alt={Title || "Blog Image"}
                      className="object-cover w-[220px] h-[100px] group-hover:scale-110 duration-300 transition-all"
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      width={220}
                      height={100}
                    />
                  </div>
                  <div className="md:flex-row flex-row w-full">
                    <div className="flex gap-2 md:my-2">
                      <div>
                        {" "}
                        <Image src={`${BLOG}/calendar.svg`} alt="Calendar icon" width="20" height="20" />
                      </div>
                      <div className="text-xs text-paragraph/60">{formattedDate}</div>
                    </div>
                    <div className="text-sm font-medium text-paragraph/80 group-hover:text-white duration-300 transition-all">
                      {Title}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default BlogRecentPost;

