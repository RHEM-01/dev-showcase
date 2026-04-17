import { cva, type VariantProps } from "class-variance-authority"
import type { HTMLAttributes } from "react"
import { cn } from "../../lib/utility"

const separator = cva(
    "border-primary/50 shrink-0",
    {
        variants: {
            orientation: {
                horizontal: "w-full border-t h-0", 
                vertical: "h-full border-l w-0",
            },
            styling: {
                dashed: "border-dashed",
                dotted: "border-dotted",
                solid: "border-solid",
            }
        },
        defaultVariants: {
            orientation: "horizontal",
            styling: "solid",
        }
    }
)

export interface SeparatorProps
    extends HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof separator> {}

export default function Separator({ orientation, styling, className, ...props }: SeparatorProps) {
    return (
        <div 
            role="separator"
            aria-orientation={orientation ?? undefined}
            className={cn(separator({ orientation, styling }), className)} 
            {...props} 
        />
    )
}