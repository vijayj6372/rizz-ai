"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Slot, Slottable } from "@radix-ui/react-slot";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-fast ease-spring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-primary hover:bg-primary-hover hover:shadow-primary-hover hover:-translate-y-0.5 active:bg-primary-active active:scale-100 active:translate-y-0",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary-hover hover:shadow-md hover:-translate-y-0.5 active:bg-secondary-hover active:scale-100 active:translate-y-0 border border-border",
        outline: "border-2 border-primary text-primary bg-transparent hover:bg-primary/10 hover:border-primary-hover active:bg-primary/20 active:border-primary-active",
        ghost: "text-foreground bg-transparent hover:bg-foreground/10 active:bg-foreground/20",
        destructive: "bg-destructive text-white shadow-sm hover:bg-destructive-hover hover:shadow-md hover:-translate-y-0.5 active:bg-destructive-hover active:scale-100 active:translate-y-0",
        success: "bg-success text-success-foreground shadow-sm hover:bg-success-hover hover:shadow-md hover:-translate-y-0.5 active:bg-success-hover active:scale-100 active:translate-y-0",
        link: "text-primary underline-offset-4 hover:underline px-0 h-auto shadow-none",
      },
      size: {
        xs: "px-2.5 py-1.5 text-xs gap-1.5 rounded-lg",
        sm: "px-3.5 py-2 text-sm gap-2 rounded-xl",
        md: "px-5 py-2.5 text-base gap-2 rounded-2xl",
        lg: "px-7 py-3 text-lg gap-2.5 rounded-2xl",
        xl: "px-9 py-4 text-xl gap-3 rounded-2xl",
        icon: "p-2.5 rounded-xl",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      loading,
      leftIcon,
      rightIcon,
      disabled,
      children,
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, fullWidth, className }))}
        disabled={disabled || loading}
        aria-busy={loading}
        aria-disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : leftIcon ? (
          <span className="flex-shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        ) : null}
        <Slottable>{children}</Slottable>
        {!loading && rightIcon && (
          <span className="flex-shrink-0" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };