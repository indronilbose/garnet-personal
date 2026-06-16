"use client";
import React from "react";
import Image from "next/image";
import { getStrapiMedia } from "@/utils/api-helper";

const RenderBlocks = ({ content }: { content: any }) => {
    if (!content) return null;

    if (typeof content === "string") {
        return <p className="mb-6 text-[#AEAEB8] text-[16px] leading-[26px] font-normal">{content}</p>;
    }

    if (Array.isArray(content)) {
        return (
            <>
                {content.map((block: any, index: number) => {
                    switch (block.type) {
                        case "paragraph":
                            return (
                                <p key={index} className="mb-6 text-[#AEAEB8] text-[16px] leading-[26px] font-normal">
                                    {block.children?.map((child: any, childIndex: number) => {
                                        if (child.type === "text") {
                                            let text = child.text;
                                            if (child.bold) text = <strong key={childIndex} className="font-bold text-[#FFFFFF]">{text}</strong>;
                                            if (child.italic) text = <em key={childIndex}>{text}</em>;
                                            if (child.underline) text = <u key={childIndex}>{text}</u>;
                                            if (child.code) text = <code key={childIndex} className="bg-gray-800 rounded px-1">{text}</code>;
                                            return text;
                                        }
                                        if (child.type === "link") {
                                            return (
                                                <a key={childIndex} href={child.url} className="text-blue-400 hover:underline">
                                                    {child.children?.[0]?.text}
                                                </a>
                                            );
                                        }
                                        return null;
                                    })}
                                </p>
                            );
                        case "heading":
                            const HeadingTag = `h${block.level || 1}` as keyof React.JSX.IntrinsicElements;
                            return (
                                <HeadingTag key={index} className="text-[#FFFFFF] text-[22px] leading-[32px] font-bold mb-6 mt-10">
                                    {block.children?.map((child: any) => child.text).join("")}
                                </HeadingTag>
                            );
                        case "list":
                            const ListTag = block.format === "ordered" ? "ol" : "ul";
                            return (
                                <ListTag key={index} className={`${block.format === "ordered" ? "list-decimal" : "list-disc"} pl-6 mb-6 space-y-2`}>
                                    {block.children?.map((item: any, itemIndex: number) => (
                                        <li key={itemIndex} className="text-[#AEAEB8] text-[16px] leading-[26px] font-normal">
                                            {item.children?.map((child: any, childIndex: number) => {
                                                if (child.type === "text") {
                                                    let text = child.text;
                                                    if (child.bold) text = <strong key={childIndex} className="font-bold text-[#FFFFFF]">{text}</strong>;
                                                    if (child.italic) text = <em key={childIndex}>{text}</em>;
                                                    if (child.underline) text = <u key={childIndex}>{text}</u>;
                                                    if (child.code) text = <code key={childIndex} className="bg-gray-800 rounded px-1">{text}</code>;
                                                    return text;
                                                }
                                                if (child.type === "link") {
                                                    return (
                                                        <a key={childIndex} href={child.url} className="text-blue-400 hover:underline">
                                                            {child.children?.[0]?.text}
                                                        </a>
                                                    );
                                                }
                                                return null;
                                            })}
                                        </li>
                                    ))}
                                </ListTag>
                            );
                        case "image":
                            return (
                                <div key={index} className="my-10 relative w-full flex flex-col items-center">
                                    <div className="relative w-full h-auto">
                                        <Image
                                            src={getStrapiMedia(block.image?.url) || "/images/blog/default-blog.webp"}
                                            alt={block.image?.alternativeText || "Blog Infographic"}
                                            width={block.image?.width || 1200}
                                            height={block.image?.height || 630}
                                            className="rounded-lg border-[0.5px] border-zinc-600 w-full h-auto object-cover"
                                        />
                                    </div>
                                    {block.image?.caption && (
                                        <p className="text-center text-gray-500 text-sm mt-3 italic">{block.image.caption}</p>
                                    )}
                                </div>
                            );
                        default:
                            return null;
                    }
                })}
            </>
        );
    }

    return null;
};

export default RenderBlocks;
