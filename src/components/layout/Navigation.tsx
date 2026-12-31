"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import { contact } from "@/data/contact";

/* ===============================
   Navigation Links
================================ */

const navigationLinks = [
    {
        label: "Projects",
        href: "#projects",
    },
    {
        label: "About",
        href: "#about",
    },
    {
        label: "Work With Me",
        href: "#contact",
    },
];

/* ===============================
   Navigation Component
================================ */

export default function Navigation() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b-2 border-india-ink bg-vanilla-cream">

            <div className="site-container">

                <div className="flex min-h-24 items-center justify-between gap-6">

                    {/* Brand Logo */}

                    <Link
                        href="/"
                        aria-label="Beauty and The Backend home"
                        onClick={() => setMenuOpen(false)}
                    >
                        <Image
                            src="/brand/logo.svg"
                            alt="Beauty & The Backend"
                            width={200}
                            height={96}
                            className="h-auto w-36 md:w-44"
                            loading="eager"
                        />
                    </Link>

                    {/* Desktop Navigation */}

                    <nav 
                        aria-label="Main navigation"
                        className="hidden items-center gap-8 md:flex lg:gap-12"
                    >
                        {navigationLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="font-body font-semibold text-india-ink transition-colors duration-150 hover:text-cherry-bomb hover:underline underline-offset-4"
                            >
                                {link.label}        
                            </Link>
                        ))}

                        <Button
                            variant="lavender"
                            href={contact.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Resume
                        </Button>
                    </nav>

                    {/* Mobile Menu Button */}

                    <button
                        type="button"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="cursor-pointer border-2 border-india-ink bg-hocus-pocus px-4 py-2 font-pixel text-2xl shadow-retro-sm md:hidden"
                    >
                        {menuOpen ? "CLOSE" : "MENU"}
                    </button>
                </div>

                {/* Mobile Navigation */}

                <nav 
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    className={` 
                        ${menuOpen ? "flex" : "hidden"} flex-col items-start gap-5 border-t border-india-ink py-6 md:hidden`}
                >
                    {navigationLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="text-lg font-semibold hover:text-cherry-bomb"
                        >
                            {link.label}
                        </Link>
                    ))}

                    <Button
                        variant="lavender"
                        href={contact.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMenuOpen(false)}
                    >
                        Resume 
                    </Button>
                </nav>
            </div>
        </header>
    )
}