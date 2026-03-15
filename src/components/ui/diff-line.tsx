import { forwardRef, type HTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const diffLineVariants = tv({
  base: "flex gap-2 p-2 font-mono text-[13px]",
  variants: {
    type: {
      removed: "bg-[#1A0A0A] text-gray-400",
      added: "bg-[#0A1A0A] text-white",
      context: "text-gray-400",
    },
  },
  defaultVariants: {
    type: "context",
  },
});

const diffPrefixVariants = tv({
  base: "w-4 flex-shrink-0",
  variants: {
    type: {
      removed: "text-red-500",
      added: "text-green-500",
      context: "text-gray-500",
    },
  },
  defaultVariants: {
    type: "context",
  },
});

export interface DiffLineProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof diffLineVariants> {
  content: string;
}

export const DiffLine = forwardRef<HTMLDivElement, DiffLineProps>(
  ({ type, content, className, ...props }, ref) => {
    const prefix = type === "removed" ? "-" : type === "added" ? "+" : " ";

    return (
      <div
        ref={ref}
        className={diffLineVariants({ type, className })}
        {...props}
      >
        <span className={diffPrefixVariants({ type })}>{prefix}</span>
        <span
          className={
            type === "removed"
              ? "text-gray-400"
              : type === "added"
                ? "text-white"
                : "text-gray-400"
          }
        >
          {content}
        </span>
      </div>
    );
  },
);

DiffLine.displayName = "DiffLine";
