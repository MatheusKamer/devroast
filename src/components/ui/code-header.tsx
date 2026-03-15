import { forwardRef, type HTMLAttributes } from "react";

export interface CodeHeaderProps extends HTMLAttributes<HTMLDivElement> {
  language: string;
  filename?: string;
}

export const CodeHeader = forwardRef<HTMLDivElement, CodeHeaderProps>(
  ({ language, filename, className, ...props }, ref) => {
    return (
      <div ref={ref} className={className} {...props}>
        <div className="flex items-center gap-3 h-10">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
          <div className="flex-1" />
          {filename && (
            <span className="font-mono text-xs text-gray-500">{filename}</span>
          )}
          {language && (
            <span className="font-mono text-xs text-gray-500">{language}</span>
          )}
        </div>
      </div>
    );
  },
);

CodeHeader.displayName = "CodeHeader";
