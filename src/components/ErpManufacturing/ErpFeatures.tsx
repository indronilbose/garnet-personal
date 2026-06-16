
"use client";

import { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";


import checkmark from "../../../public/erp-manufacturing/Draw Check mark.svg";
import Container from "../Container/Container";

const features = [
  [
    "Inventory Management",
    "Procurement & Vendor Management",
    "CRM (Customer Relationship Management)",
    "E-Commerce & Payments",
    "E-Invoicing & GST Compliance",
    "Resource Planning",
  ],
  [
    "Warehouse Management",
    "Finance & Accounting",
    "Project & Task Management",
    "Approvals & Workflow Automation",
    "Production & Manufacturing Planning",
    "Customer Support & Service Desk",
  ],
  [
    "Sales & Billing",
    "Human Resource & Payroll",
    "Marketing Automation",
    "Reporting & Business Intelligence",
    "Supply Chain Management",
    "Integration Ecosystem",
  ],
];

export default function ErpFeatures() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section className="bg-[#0a0f1a] text-white py-12 md:py-16">
      <Container className="px-6 md:px-14">
   
        <div className="flex justify-start mb-8" data-aos="fade-right">
          <span className="border border-white rounded-full w-[180px] h-[50px] flex items-center justify-center text-lg md:text-xl font-medium tracking-wide">
            BENEFITS
          </span>
        </div>

     
        <h2
          className="text-xl sm:text-2xl md:text-3xl font-semibold mb-10 leading-snug"
          data-aos="fade-up"
        >
          Key ERP Features For Manufacturing
        </h2>

  
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10"
          data-aos="fade-up"
        >
          {features.map((col, colIdx) => (
            <ul key={colIdx} className="space-y-4">
              {col.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start space-x-3"
                  data-aos="fade-up"
                  data-aos-delay={idx * 100}
                >
                  <Image
                    src={checkmark}
                    alt="checkmark"
                    width={15}
                    height={15}
                    className="-rotate-6 mt-1"
                  />
                  <span className="text-sm sm:text-base">{feature}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </Container>
    </section>
  );
}
