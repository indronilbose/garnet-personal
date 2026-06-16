import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface SecondaryButtonProps {
  name: string;
  url?: string;
  className?: string;
  width?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  target?: string;
  rel?: string;
}

export function SecondaryButton({ 
  name, 
  url, 
  className = "", 
  width = "fit-content", 
  onClick, 
  icon,
  target,
  rel
}: SecondaryButtonProps) {
  const content = (
    <Button
      onClick={onClick}
      className={`flex items-center text-white transition-all hover:scale-[1.02] active:scale-[0.98] bg-[#040404] hover:bg-[#040404]/90 capitalize flex-shrink-0 ${className}`}
      style={{
        width: width,
        height: "39px",
        borderRadius: "6px",
        padding: "10px 20px",
        gap: "10px"
      }}
    >
      {icon && <span className="flex-shrink-0 flex items-center justify-center">{icon}</span>}
      <span
        className="flex items-center justify-center align-middle"
        style={{
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          fontWeight: 400,
          fontSize: "16px",
          lineHeight: "100%",
          letterSpacing: "-0.05em",
          verticalAlign: "middle"
        }}
      >
        {name}
      </span>
    </Button>
  );

  if (url) {
    return (
      <Link href={url} target={target} rel={rel}>
        {content}
      </Link>
    );
  }
  return content;
}
