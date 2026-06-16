import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PrimaryButtonProps {
  name: string;
  url: string;
  className?: string;
  width?: string;
}

export function PrimaryButton({ name, url, className = "", width = "max-content" }: PrimaryButtonProps) {
  return (
    <Link href={url}>
      <Button
        className={`bg-primary hover:bg-primary-dark text-white border-none capitalize flex items-center justify-center ${className}`}
        style={{
          width: width,
          height: "39px",
          borderRadius: "6px",
          padding: "10px 20px",
          gap: "10px",
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          fontWeight: 400,
          fontSize: "16px",
          lineHeight: "100%",
          letterSpacing: "-0.05em",
          verticalAlign: "middle"
        }}
      >
        {name}
        <img src="/home/add.svg" alt="" className="w-3.5 h-3.5 flex-shrink-0" />
      </Button>
    </Link>
  );
}
