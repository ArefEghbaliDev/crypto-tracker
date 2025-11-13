import { cva } from "class-variance-authority";

export const buttonVariants = cva(
    "inline-flex items-center disabled:cursor-not-allowed justify-center gap-2 cursor-pointer whitespace-nowrap rounded prose-body-md-bold transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
    {
        variants: {
            variant: {
                default: "bg-fg-default text-bg-default hover:bg-fg-muted active:bg-bg-muted",
                destructive: "bg-red-400 text-bg-default hover:bg-red-900",
                outline:
                    "border bg-transparent shadow-xs hover:bg-bg-muted border-border-default text-fg-default",
                secondary:
                    "bg-bg-muted border border-border-default text-fg-default hover:bg-bg-subtle",
                ghost: "text-fg-default hover:bg-bg-muted",
                link: "text-primary underline-offset-4 hover:underline",
            },
            size: {
                default: "h-9 px-4",
                sm: "h-7 px-2",
                lg: "h-10 rounded-md px-6",
                icon: "size-9",
            },
        },
        defaultVariants: {
            variant: "outline",
            size: "default",
        },
    },
);
