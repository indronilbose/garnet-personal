import React from "react";

/**
 * Parses text and converts line breaks like "\n", "/n", "\N", "/N", or literal newlines
 * into HTML <br /> tags, returning a React.ReactNode.
 */
export function parseLineBreaks(text?: string | null): React.ReactNode {
  if (typeof text !== "string") {
    return text || null;
  }
  
  // Regex matches:
  // - \\n (matches literal backslash followed by n or N)
  // - \/n (matches literal forward slash followed by n or N)
  // - \n (matches actual newline character)
  const regex = /\\n|\/n|\n/i;
  const parts = text.split(regex);
  
  return parts.map((part, index) => (
    <React.Fragment key={index}>
      {part}
      {index < parts.length - 1 && <br />}
    </React.Fragment>
  ));
}
