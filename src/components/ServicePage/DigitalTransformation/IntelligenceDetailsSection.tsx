import Image from "next/image";
import React from "react";

type Props = {
  data: any[];
  selectedItem: number | null;
};

const IntelligenceDetailsSection = ({ data, selectedItem }: Props) => {
  const selectedItemData = selectedItem
    ? data.find((item) => item.id === selectedItem)
    : null;

  if (!selectedItemData) return null;
  return (
    <div className="xl:w-[700px] xl:py-0 py-2 lg:py-0 transition-all duration-500">
      <Image
        src={selectedItemData.image2}
        alt={selectedItemData.alt}
        className="w-[450px] h-[250px] md:w-[682px] md:h-[422px]"
        width="682"
        height="422"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        loading="lazy"
      />
      <h3 className="text-white text-lg xl:text-2xl mt-2 xl:mt-4">
        {selectedItemData.title}
      </h3>
      <p className="text-paragraph/70 xl:text-md text-sm tracking-wide leading-7">
        {selectedItemData.content}
      </p>
    </div>
  );
};

export default IntelligenceDetailsSection;
