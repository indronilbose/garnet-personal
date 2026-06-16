"use client";

import Container from "@/components/Container/Container";
import Image from "next/image";
import React from "react";

interface EventCardProps {
  tag?: string;
  headerTitle?: string;
  headerDescription?: string;
  eventLink?: string;
  eventImage?: string;
}

export default function NewEventCard({ 
  tag, 
  headerTitle, 
  headerDescription,
  eventLink,
  eventImage,
}: EventCardProps) {

  return (
    <Container withGrid pt={false} pb={false} noPadding className="bg-white py-10 md:py-20">
      
      {/* Header Section */}
      {(tag || headerTitle || headerDescription) && (
        <div className="col-span-full flex flex-col items-center text-center mb-8 md:mb-16 px-5 w-full mx-auto">
          {tag && (
            <p 
              className="capitalize mb-4"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "24px",
                fontWeight: 400,
                lineHeight: "100%",
                letterSpacing: "-0.05em",
                color: "#6F6F6F"
              }}
            >
              {tag}
            </p>
          )}
          {headerTitle && (
            <h2 
              className="capitalize mb-6"
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "40px",
                fontWeight: 500,
                lineHeight: "100%",
                letterSpacing: "-0.05em",
                maxWidth: "600px"
              }}
            >
              {headerTitle}
            </h2>
          )}
          {headerDescription && (
            <p 
              className=""
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: "18px",
                fontWeight: 400,
                lineHeight: "26px",
                letterSpacing: "-0.02em",
                color: "#6F6F6F",
                maxWidth: "672px"
              }}
            >
              {headerDescription}
            </p>
          )}
        </div>
      )}

      {/* Image Section */}
      <div className="col-span-full flex justify-center w-full px-5">
        <a 
          href={eventLink || "https://infosecmaestros.cioaxis.com/"} 
          target="_blank" 
          rel="noopener noreferrer"
          className="relative block hover:opacity-95 transition-opacity w-full max-w-[1390px] aspect-[16/9] md:aspect-auto md:h-[717px]"
          style={{
            opacity: 1,
          }}
        >
          <Image
            src={eventImage || "/event/cicoimage.jpg"}
            alt="Event Card"
            fill
            className="object-contain"
          />
        </a>
      </div>
    </Container>
  );
}
