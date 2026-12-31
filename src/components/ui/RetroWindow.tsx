import { loadEnvFile } from "process";
import type { ReactNode } from "react";

/* ==============================
    Window Colour Variants 
================================*/

const titleBarColours = {
    pink: "bg-hot-gossip",
    lavender: "bg-hocus-pocus",
    gold: "bg-golden-hour",
    peach: "bg-peach-fuzz",
    cream: "bg-vanilla-cream",
};

const backgroundColours = {
    cream: "bg-vanilla-cream",
    lavender: "bg-hocus-pocus",
}

/* ==============================
    Window Properties
================================*/

type RetroWindowProps = {
    title: string;
    children: ReactNode;
    titleBar?: keyof typeof titleBarColours;
    background?: keyof typeof backgroundColours;
    centeredTitle?: boolean;
    className?: string;
    contentClassName?: string; 
}

/* ==============================
    Retro Window Component
================================*/

export default function RetroWindow({
    title, children, titleBar = "pink", background = "cream",
    centeredTitle = false, className = "", contentClassName = "",
}: RetroWindowProps) {
    return (
        <div className={`border-2 border-india-ink shadow-window
                        ${backgroundColours[background]} ${className}`}
        >

            {/* Window Title Bar */}
            <div className={`flex items-center gap-3 border-b-2 border-india-ink
                            px-3 py-1 ${titleBarColours[titleBar]}`}
            >
                {centeredTitle && (
                    <span className="w-13 shrink-0" aria-hidden="true" />
                )}

                <span className={`min-w-0 flex-1 font-pixel text-xl leading-tight wrap-anywhere ${centeredTitle ? "text-center" : "text-left"}`}>
                    {title}
                </span>

                {/* Decorative Window Controls */}

                <div className="flex shrink-0 gap-2" aria-hidden="true">
                    <span className="size-3 rounded-full bg-india-ink" />
                    <span className="size-3 rounded-full bg-india-ink" />
                    <span className="size-3 rounded-full bg-india-ink" /> 
                </div>
            </div>

            {/* Window Content */}

            <div className={contentClassName}>
                {children}
            </div>
        </div>  
    )
}