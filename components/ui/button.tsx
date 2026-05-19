import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-1 focus-visible:ring-offset-bone-light",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-bone-light rounded-full shadow-[0_8px_24px_-12px_rgba(20,24,31,0.45)] hover:bg-clay-deep hover:-translate-y-px",
        secondary:
          "bg-bone-light text-ink border border-line-strong rounded-full hover:bg-bone-dark/60",
        ghost:
          "text-ink-soft hover:text-ink hover:bg-bone-dark/40 rounded-md",
        danger:
          "bg-clay text-bone-light rounded-full hover:bg-clay-deep",
        link:
          "text-ink underline-offset-2 hover:underline hover:text-clay-deep px-0",
        accent:
          "bg-clay-light text-ink rounded-full hover:bg-clay hover:text-bone-light",
      },
      size: {
        sm: "h-8 px-3 text-[12px]",
        md: "h-10 px-4 text-[14px]",
        lg: "h-12 px-6 text-[15px]",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
