import React, { useCallback, useEffect, useState } from "react";
import Container from "../Container/Container";
import Image from "next/image";
import Link from "next/link";
import { fetchAPI } from "@/utils/fetch-api";
import { NEXT_PUBLIC_STRAPI_API_TOKEN, getStrapiMedia } from "@/utils/api-helper";
import { ChevronLeft, ChevronRight } from "lucide-react";

const BlogGridNewComponent = ({ category }: { category?: string }) => {
  const [blogData, setBlogData] = useState<{ id: number; attributes: any }[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const postsPerPage = 6;

  const fetchData = useCallback(async (page = 1) => {
    setIsLoading(true);
    try {
      const token = NEXT_PUBLIC_STRAPI_API_TOKEN;
      const path = `/blogs`;

      const filters: any = {};

      if (category && category !== "New Uploaded") {
        filters.category = { $eq: category };
      }

      const urlParamsObject = {
        sort: { createdAt: "desc" },
        populate: "*",
        publicationState: "live",
        filters: filters,
        pagination: {
          page: page,
          pageSize: postsPerPage,
        },
      };
      const options = { headers: { Authorization: `Bearer ${token}` } };
      const responseData = await fetchAPI(path, urlParamsObject, options);

      setBlogData(responseData.data);
      setTotalPages(responseData.meta.pagination.pageCount);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setIsLoading(false);
    }
  }, [postsPerPage, category]);

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage, fetchData]);

  useEffect(() => {
    setCurrentPage(1); 
  }, [category]);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const blogItems = blogData.map((banner) => {
    const { id, attributes } = banner;
    const { Title, slug, altText } = attributes;
    const imageUrl = attributes.image?.data?.[0]?.attributes?.url
      ? getStrapiMedia(attributes.image.data[0].attributes.url)
      : '/images/blog/default-blog.webp';

    return (
      <Link href={`/blogs/${slug}`} key={id}>
        <div className="bg-white bg-opacity-5 rounded-md pb-2">
          <div className="relative w-full h-0 pb-[68.34%]">
            <Image
              src={imageUrl}
              alt={altText || Title || "Blog image"}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
          <h2 className="text-white text-opacity-60 text-size-m font-sans text-lg mt-5 text-center px-2">
            {Title}
          </h2>
        </div>
      </Link>
    );
  });

  return (
    <div className="min-h-screen bg">
      <Container className="xl:h-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 py-6">
          {isLoading ? (
            <div className="text-white text-center col-span-full py-20">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
                <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
              </div>
            </div>
          ) : blogItems.length > 0 ? (
            blogItems
          ) : (
            <div className="text-white text-center col-span-full py-20">No data available</div>
          )}
        </div>

    
        {totalPages > 1 && (
          <div className="w-full flex justify-center py-12">
            <nav className="flex items-center gap-2 p-2 rounded-full">
              <button
                onClick={() => paginate(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-full hover:bg-white/10 text-white disabled:opacity-30 disabled:hover:bg-transparent transition-all duration-200"
                aria-label="Previous page"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => {
                  const pageNumber = i + 1;
                  const isActive = currentPage === pageNumber;

                  return (
                    <button
                      key={pageNumber}
                      onClick={() => paginate(pageNumber)}
                      className={`min-w-[40px] h-[40px] rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${isActive
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 scale-110"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                        }`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-full hover:bg-white/10 text-white disabled:opacity-30 disabled:hover:bg-transparent transition-all duration-200"
                aria-label="Next page"
              >
                <ChevronRight size={20} />
              </button>
            </nav>
          </div>
        )}
      </Container>
    </div>
  );
};

export default BlogGridNewComponent;
