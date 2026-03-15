import * as TogglePrimitive from "@radix-ui/react-toggle";
import {
  type ComponentPropsWithoutRef,
  type ElementRef,
  forwardRef,
} from "react";
import { tv } from "tailwind-variants";

const toggleVariants = tv({
  base: "inline-flex items-center gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] disabled:pointer-events-none disabled:opacity-50",
  variants: {
    checked: {
      true: "text-green-500",
      false: "text-gray-400",
    },
  },
  defaultVariants: {
    checked: false,
  },
});

const toggleTrackVariants = tv({
  base: "relative h-[22px] w-[40px] rounded-full p-[3px] transition-colors",
  variants: {
    checked: {
      true: "bg-green-500",
      false: "bg-[#27272a]",
    },
  },
  defaultVariants: {
    checked: false,
  },
});

const toggleKnobVariants = tv({
  base: "block h-4 w-4 rounded-full bg-[#0A0A0A] transition-transform",
  variants: {
    checked: {
      true: "translate-x-[18px]",
      false: "translate-x-0",
    },
  },
  defaultVariants: {
    checked: false,
  },
});

export interface ToggleProps
  extends Omit<
    ComponentPropsWithoutRef<typeof TogglePrimitive.Root>,
    "checked" | "onCheckedChange" | "defaultPressed"
  > {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
}

export const Toggle = forwardRef<
  ElementRef<typeof TogglePrimitive.Root>,
  ToggleProps
>(({ checked, onCheckedChange, label, className, ...props }, ref) => {
  return (
    <TogglePrimitive.Root
      ref={ref}
      className={toggleVariants({ checked, className })}
      pressed={checked}
      onPressedChange={onCheckedChange}
      aria-label={label}
      {...props}
    >
      <div className={toggleTrackVariants({ checked })}>
        <div className={toggleKnobVariants({ checked })} />
      </div>
      <span className="font-mono text-xs">{label}</span>
    </TogglePrimitive.Root>
  );
});

Toggle.displayName = "Toggle";
