"use client";
import React, { useEffect, useState } from "react";
import Container from "../Container/Container";
import AOS from "aos";
import "aos/dist/aos.css";
import PopUpCard from "../PopupCard/PopUpCard";
import { NEXT_PUBLIC_STRAPI_API_URL } from "@/utils/api-helper";
import { LOADER } from "@/utils/image-imports";


import Image from "next/image";
import SectionHeading from "../HeadingComponent/SectionHeading";

type Props = {};

const services = [
  {
    id: 1,
    serviceName: "Software Development Services",
  },
  {
    id: 2,
    serviceName: "UI/UX",
  },
  {
    id: 3,
    serviceName: "AI & ML Solution ",
  },
  {
    id: 4,
    serviceName: "No-Code, Low-Code",
  },
  {
    id: 5,
    serviceName: "Staff Augmentation",
  },
  {
    id: 6,
    serviceName: "Digital Transformation",
  },
  {
    id: 7,
    serviceName: "Software Maintenance and Support",
  },
  {
    id: 8,
    serviceName: "Web and Mobile App development",
  },
];

const TransformBusiness = (props: Props) => {
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCard, setShowCard] = useState({ show: false, status: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `${NEXT_PUBLIC_STRAPI_API_URL}/api/service-requests`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: {
              email: email,
              service: service,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit service request");
      }
      setShowCard({ show: true, status: "success" });
      setEmail("");
      setService("");
    } catch (error) {
      console.error("Error:", error);
      setShowCard({ show: true, status: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 300,
      easing: "ease-in-sine",
      delay: 50,
    });
  }, []);

  useEffect(() => {
    if (showCard.show) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [showCard]);

  return (
    <section className="bg-complex-gradient py-12 mt-20 overflow-x-hidden">
      <Container className="flex flex-col items-center justify-center gap-2">
        <SectionHeading
          heading="Ready To Transform Your Business?"
          desc="Leave your email, select a service, and let&apos;s get started!"
          centerText={true}
        />
        <div className="flex flex-col items-start justify-start gap-4 xl:flex xl:flex-row xl:gap-6 w-full">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col items-start justify-start gap-4 xl:flex xl:flex-row xl:items-center xl:justify-center xl:gap-6 w-full"
          >
            <input
              className="w-full bg-transparent px-4 py-3 border border-form-border-color xl:w-[250px] text-paragraph/60 font-light rounded-lg transition-colors duration-200 focus:outline-none focus:border-1 focus:border-sky-500 focus:ring-1"
              name="email"
              placeholder="Email Id"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <select
              className="w-full bg-transparent border border-form-border-color px-4 py-3 outline-none xl:w-[300px] text-paragraph/60 font-light rounded-lg transition-all duration-300 focus:outline-none focus:border-1 focus:border-sky-500 focus:ring-1"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
            >
              <option value="" disabled>
                Please choose service
              </option>
              {services.map((service) => (
                <option
                  key={service.id}
                  value={service.serviceName}
                  className="bg-background"
                >
                  {service.serviceName}
                </option>
              ))}
            </select>
            <button
              className={`overflow-hidden relative min-w-[161px] min-h-[52px] p-3 bg-white text-btn-primary border-none rounded-md text-lg font-semibold cursor-pointer z-10 group hover:text-white uppercase ${
                loading ? "cursor-wait" : ""
              }`}
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <Image src={`${LOADER}/loader.svg`} alt="Loading..." width={25} height={25} />
                </span>
              ) : (
                "Submit"
              )}
              <span
                className={`group-hover:opacity-100 group-hover:duration-1000 text-btn-primary duration-100 opacity-0 absolute text-lg left-12 z-10 text-center place-content-center`}
              >
                {loading ? "" : "Submit"}
              </span>
            </button>
          </form>
        </div>

        {showCard.show && (
          <PopUpCard
            onClose={() => setShowCard({ show: false, status: "" })}
            status={showCard.status}
          />
        )}
      </Container>
    </section>
  );
};


TransformBusiness.displayName = "TransformBusiness";

export default TransformBusiness;
