import type { HTMLAttributes } from "react";
import { codeToHtml } from "shiki";

export interface CodeBlockProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  code: string;
  language: string;
  filename?: string;
}

export async function CodeBlock({
  code,
  language,
  filename,
  className,
  ...props
}: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang: language,
    theme: "vesper",
  });

  return (
    <div className={className} {...props}>
      <div className="flex items-center justify-between h-10 px-4 border-b border-[#27272a]">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
        </div>
        <div className="flex items-center gap-4">
          {filename && (
            <span className="font-mono text-xs text-gray-500">{filename}</span>
          )}
          <span className="font-mono text-xs text-gray-500">{language}</span>
        </div>
      </div>
      <div
        className="p-3 bg-[#0A0A0A] overflow-x-auto"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki outputs safe HTML
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
