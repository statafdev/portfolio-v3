import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ZERO base styles; default variant is exactly your class string.
const buttonVariants = cva("", {
  variants: {
    variant: {
      default:
        "text-sm md:text-base tracking-wide opacity-100 hover:opacity-60 transition-opacity duration-300 ease-in-out font-medium",
      "animated-underline":
        "relative text-sm md:text-base tracking-wide transition-opacity duration-300 ease-in-out font-light",
      // Optional: keep other variants available but EMPTY so they add nothing.
      destructive: "",
      outline: "",
      secondary: "",
      ghost: "",
      link: "",
    },
    // Keep size keys but make them no-ops so they add nothing.
    size: {
      default: "",
      sm: "",
      lg: "",
      icon: "",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

function Button({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  // Add the animated underline for the specific variant
  const isAnimatedUnderline = variant === "animated-underline";

  return (
    <Comp
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size }),
        className,
        isAnimatedUnderline && "group"
      )}
      {...props}
    >
      {children}
      {isAnimatedUnderline && (
        <div className="absolute -bottom-1 h-0.5 bg-black w-0 group-hover:w-full transition-all duration-300 ease-in-out ltr:left-0 rtl:right-0" />
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
