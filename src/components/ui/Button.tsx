import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utility";

const button = cva("button", {
  variants: {
    intent: {
      primary: ["bg-primary", "text-white", "border-transparent"],
      secondary: ["bg-white", "text-gray-800", "border-gray-400"],
      outline: ["bg-primary/15", "text-primary", "border-primary"],
    },
    size: {
      small: ["text-sm", "py-1", "px-2"],
      medium: ["text-base", "py-2", "px-4"],
      icon: ["p-2"]
    },
    disabled: {
      false: null,
      true: ["opacity-50", "cursor-not-allowed"],
    },
  },
  compoundVariants: [
    {
      intent: "primary",
      disabled: false,
      class: "hover:bg-primary/80",
    },
    {
      intent: "secondary",
      disabled: false,
      class: "hover:bg-secondary/80",
    },
    {
      intent: "outline",
      disabled: false,
      class: "hover:bg-primary/10",
    },
  ],
  defaultVariants: {
    disabled: false,
    intent: "primary",
    size: "medium",
  },
});

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "disabled">,
    VariantProps<typeof button> {}

export const Button: React.FC<ButtonProps> = ({
  className,
  intent,
  size,
  disabled,
  ...props
}) => (
  <button
    className={cn(button({ intent, size, disabled }), className)}
    disabled={disabled || undefined}
    {...props}
  />
);
