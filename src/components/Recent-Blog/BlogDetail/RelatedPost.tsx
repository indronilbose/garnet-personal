import React from "react";
import Container from "../../Container/Container";

import BlogCardRelated from "./BlogCardRelated";



const RelatedPost = () => {
  return (
    <section>
     
      <div className="xl:mt-[103px] lg:mt-[103px] md:mt-[90px] mt-[80px]">
        <Container>   
          <div className="mx-auto max-w-7xl w-full relative p-0 pb-[48px] gap-[56px]">
            <div className="w-full flex justify-center mb-4">
              <button className="bg-[linear-gradient(92.72deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_100%)] px-4 py-2 rounded-full font-normal leading-[1.5] border border-[#FFFFFF1A] text-white">
                Related post
              </button>
            </div>

            <div className="w-full max-w-[572px] mx-auto h-auto flex justify-center">
              <h1 className="text-2xl md:text-3xl sm:text-lg lg:text-3xl py-3 text-white text-center">
                Related posts
              </h1>
            </div>
          </div>

          <div className="overflow-x-hidden sm:overflow-hidden md:overflow-hidden">
            <BlogCardRelated />
          </div>
        </Container>
      </div>
    </section>
  );
};

export default RelatedPost;
