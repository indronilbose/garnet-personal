import React from "react";
import { Button } from "@/components/ui/button";

interface SubmitButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  name: string;
  width?: string;
  className?: string;
  isLoading?: boolean;
}

export function SubmitButton({ 
  name, 
  className = "", 
  width = "max-content",
  type = "submit",
  isLoading = false,
  ...props 
}: SubmitButtonProps) {
  return (
    <Button
      type={type}
      className={`bg-primary hover:bg-primary-dark text-white border-none capitalize flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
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
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <>
          <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3V4a10 10 0 100 20v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
          </svg>
          Submitting…
        </>
      ) : (
        <>
          {name}
          <img src="/home/add.svg" alt="" className="w-3.5 h-3.5 flex-shrink-0" />
        </>
      )}
    </Button>
  );
}
