import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utility";
import type { HTMLAttributes } from "react";

const card = cva(
  "rounded-xl border transition-all duration-200 shadow-sm",
  {
    variants:{
      intent: {
        primary: "bg-card border-border text-card-foreground",
        secondary: "bg-muted border-border text-muted-foreground",
        accent: "bg-indigo-50 border-indigo-200 text-indigo-900 dark:bg-indigo-950 dark:border-indigo-800 dark:text-indigo-100",
        danger:    "bg-red-50 border-red-200 text-red-900 dark:bg-red-950 dark:border-red-800 dark:text-red-100",
      },
      padding: {
        none: "p-0",
        sm: "p-2",
        md: "p-4",
        lg: "p-6",
      },
      hoverable: {
        true: "hover:shadow-md hover:-translate-y-1 cursor-pointer",
        false: "",
      }
    },
    defaultVariants: {
      intent: "primary",
      padding: "md",
      hoverable: false,
    }
  }
)

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof card> {}

export function Card({
  className,
  intent,
  padding,
  hoverable,
  ...props
}: CardProps) {
  return (
    <div 
      className={cn(card({ intent, padding, hoverable }), className)}
      {...props}
    />
  )
}

export interface CardHeaderProps
  extends HTMLAttributes<HTMLDivElement> {}

export function CardHeader({className}: CardHeaderProps) {
  return (
    <div
      className={cn("px-6 py-4 border-b border-border", className)}
    />
  )
}

export interface CardContentProps 
  extends React.HTMLAttributes<HTMLDivElement> {}

export const CardContent = ({ className, ...props }: CardContentProps) => {
  return (
    <div
      className={cn("px-6 py-4", className)}
      {...props}
    />
  );
};