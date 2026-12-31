import Link from "next/link";
import type { ReactNode, ComponentPropsWithoutRef } from "react";

/* ==================================
    Button Variants
====================================*/

const variants = {
    primary: "bg-hot-gossip",
    secondary: "bg-vanilla-cream",
    lavender: "bg-hocus-pocus",
    gold: "bg-golden-hour",
    peach: "bg-peach-fuzz",
};

/* ==================================
    Button Properties
====================================*/

type BaseProps = {
    children: ReactNode;
    variant?: keyof typeof variants;
    clasName?: string;
};

type ButtonProps = BaseProps &
    (
        | ({ href: string; } & Omit<ComponentPropsWithoutRef<typeof Link>, "href">)
        | ({ href?: never; } & ComponentPropsWithoutRef<"button">)
    );

/* ==================================
    Button Component
====================================*/

export default function Button({
    children, variant = "primary", className = "", ...props
}: ButtonProps) {

    const styles = `inline-flex items-center justify-center gap-2 min-h-11
                    px-6 py-3 border-2 border-india-ink font-body font-bold
                    text-base text-india-ink text-center cursor-pointer 
                    shadow-retro transition-[translate,box-shadow] duration-150 
                    ease-out hover: -translate-x-0.5 hover: -translate-y-0.5
                    hover:shadow-retro-lg active:translate-x-0.5 active:translate-y-0.5 
                    active:shadow-retro-sm disabled:opacity-50 disabled:cursor-not-allowed
                    disabled:translate-none disabled:shadow-none motion-reduce:transition-none
                    ${variants[variant]} ${className}`;
    
    if (props.href !== undefined) {
        return (
            <Link {...props} className={styles}>
                {children}
            </Link>
        );
    }

    return (
        <button type="button" {...props} className={styles}>
            {children}
        </button>
    );
}