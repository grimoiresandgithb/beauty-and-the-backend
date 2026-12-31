import type { ReactNode } from "react";

/*=================================   
    Section Heading Properties
==================================*/

type SectionHeadingProps = {
    label?: string;
    children: ReactNode;
    alignment?: "left" | "center";
    labelStyle?: "default" | "paper";
    className?: string
};

/*=================================   
    Section Heading Component
==================================*/

export default function SectionHeading({
    label, children, alignment = "left", labelStyle = "default", className = "",
}: SectionHeadingProps) {
    return (
        <div 
            className={`
                ${alignment === "center" ? "text-center" : "text-left"}
                ${className}
                `}
        >

            {/* Section Label */}

            {label && (
                <span className={`mb-3 inline-block font-pixel text-xl uppercase leading-none
                            ${
                                labelStyle === "paper"
                                    ? "bg-india-ink text-vanilla-cream px-3 py-1 -rotate-2"
                                    : "text-india-ink"
                            }
                        `}
                >
                    {label}
                </span>
            )}

            {/* Section Title */}
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                {children}
            </h2>
        </div>
    );
}