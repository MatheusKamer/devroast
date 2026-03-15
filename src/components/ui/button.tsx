import { type ButtonHTMLAttributes, forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const buttonVariants = tv({
  base: "inline-flex items-center justify-center font-mono text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  variants: {
    variant: {
      default: "bg-green-500 text-[#0A0A0A] hover:bg-green-600",
      outline:
        "border border-green-500 bg-transparent text-green-500 hover:bg-green-500/10",
      ghost: "bg-transparent text-[#0A0A0A] hover:bg-gray-100",
    },
    size: {
      default: "py-[10px] px-6 gap-2",
      sm: "py-2 px-4 gap-1.5 text-xs",
      lg: "py-3 px-8 gap-3",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={buttonVariants({ variant, size, className })}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
