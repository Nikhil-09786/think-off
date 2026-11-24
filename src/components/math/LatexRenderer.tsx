"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface LatexRendererProps {
  content: string;
  className?: string;
  block?: boolean;
}

export default function LatexRenderer({ content, className = "", block = false }: LatexRendererProps) {
  const renderedContent = useMemo(() => {
    if (!content) return "";

    try {
      // If content is purely math, render directly
      if (block) {
        return katex.renderToString(content, {
          displayMode: true,
          throwOnError: false,
        });
      }

      // Parse markdown-style text with inline $...$ or block $$...$$
      const parts = content.split(/(\$\$[\s\S]*?\$\$|\$[^\$]+?\$)/g);

      return parts
        .map((part) => {
          if (part.startsWith("$$") && part.endsWith("$$")) {
            const math = part.slice(2, -2).trim();
            return katex.renderToString(math, {
              displayMode: true,
              throwOnError: false,
            });
          } else if (part.startsWith("$") && part.endsWith("$")) {
            const math = part.slice(1, -1).trim();
            return katex.renderToString(math, {
              displayMode: false,
              throwOnError: false,
            });
          } else {
            // Standard text with basic newline formatting
            return part
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/\n/g, "<br/>");
          }
        })
        .join("");
    } catch (e) {
      console.warn("KaTeX rendering error:", e);
      return content;
    }
  }, [content, block]);

  return (
    <div
      className={`prose-math leading-relaxed break-words ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedContent }}
    />
  );
}
