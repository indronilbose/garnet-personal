"use client";
import React, { useCallback, useEffect, useState } from "react";
import Container from "../Container/Container";
import ContentImageFlexSection from "./ContentImageFlexSection";
import { fetchAPI } from "@/utils/fetch-api";
import { useRouter } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";
import { NEXT_PUBLIC_STRAPI_API_TOKEN } from "@/utils/api-helper";

type Props = {};

const heading = {
  head: "Transform Your Business with Our Comprehensive Services",
  para: "Harness the power of technology to drive success. Discover our range of services designed to drive innovation and efficiency",
};
const ServicePageDetails = (props: Props) => {
  const [serviceData, setServiceData] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  const fetchData = useCallback(async (start: number, limit: number) => {
    setLoading(true);
    try {
      const token = NEXT_PUBLIC_STRAPI_API_TOKEN;
      const path = `/businesses`;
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
        setServiceData(responseData.data);
      } else {
        setServiceData((prevData) =>
          start === 0 ? responseData.data : [...prevData, ...responseData.data]
        );
      }
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  }, []);
  useEffect(() => {
    fetchData(0, Number(process.env.NEXT_PUBLIC_PAGE_LIMIT));
  }, [fetchData]);

  return (
    <section className="flex flex-col items-center justify-center">
      <Container className="flex flex-col items-center justify-center py-8">
        <div>
          <h2 data-aos="fade-right" data-aos-duration="1000" className="w-full text-xl md:text-3xl text-white md:w-[60%] text-center font-medium tracking-wide">
            Transform Your Business with Our Comprehensive Services
          </h2>
          <p className="text-paragraph/60 pt-2 hover:text-white hover:transition-all hover:duration-150 xl:mb-7 mb-3 text-center md:w-[60%]">
            Harness the power of technology to drive success. Discover our range
            of services designed to drive innovation and efficiency
          </p>
        </div>
      </Container>
      <ContentImageFlexSection serviceData={serviceData} />
    </section>
  );
};

export default ServicePageDetails;
