"use client";


import bgimage from "../../../public/erp-manufacturing/erpplatfromimg.png";
import icon1 from "../../../public/erp-manufacturing/Point.svg";

import ImageTextComponent from "./ImageTextComponent";
import ComparisonComponent from "./ComparisonComponent";
import bgimage1 from "../../../public/erp-manufacturing/servicesectionbgimage.png";

const comparisonData = {
  title: "Why Manufacturers Choose ERP",
  data: {
    without: [
      "25–30% Of Productive Hours Lost In Manual Entries & Paperwork",
      "Stock Errors Leading To Overproduction Or Shortages",
      "Month-End Finance Closing Takes Weeks Instead Of Days",
      "Lack Of Visibility Across Shop Floor, Inventory & Accounts",
    ],
    with: [
      "Save 1,240+ Hours/Month On Repetitive Tasks",
      "Reduce Stock Errors By Up To 45%",
      "Shorten Finance Closing Cycles By 40%",
      "Gain Real-Time Visibility Into Production, Sales & Supply Chain",
    ],
  },
};

const firstColumnData = {
  title: "Our ERP Platforms",
  para: "We specialize in multi-ERP solutions for manufacturing SMEs:",
  data: [
    {
      icon: icon1,
      heading: "ERPNext",
      description:
        "Open-source, modular, highly customizable. Perfect for SMB manufacturers needing quick ROI.",
    },
    {
      icon: icon1,
      heading: "Microsoft Dynamics 365 Business Central",
      description:
        "Ideal for mid-sized manufacturers managing operations & finance.",
    },
    {
      icon: icon1,
      heading: "Microsoft Dynamics 365 Finance & Operations",
      description: "Enterprise-grade ERP for scaling plants & multi-unit operations.",
    },
    {
      icon: icon1,
      heading: "SAP Business One",
      description: "Robust ERP tailored for mid-market manufacturing growth.",
    },
  ],
};

const secondColumnData = {
  image: bgimage,
};

const ErpUseCases = () => {
  return (

      <section
      className="w-full bg-no-repeat bg-cover bg-center py-16"
      style={{ backgroundImage: `url(${bgimage1.src})` }}
    >


   
    <div className="space-y-16 overflow-x-hidden">
      {/* Top Section - Comparison */}
      <ComparisonComponent
        title={comparisonData.title}
        data={comparisonData.data}
      />

      {/* Bottom Section - ERP Platforms */}
      <ImageTextComponent
        firstColumnData={firstColumnData}
        secondColumnData={secondColumnData}
      />
    </div>
     </section>
  );
};
export default ErpUseCases;
