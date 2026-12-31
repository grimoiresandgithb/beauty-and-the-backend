import { contact } from "@/data/contact";
import Image from "next/image";
import Link from "next/link";

/* ===============================
   Footer Links
================================ */

const exploreLinks = [
    {
        label: "Projects",
        href: "/#projects",
    },
    {
        label: "About Me",
        href: "/#about",
    },
    {
        label: "Work With Me",
        href: "/#contact",
    },
];

const socialLinks = [
    {
        label: "Email",
        href: `mailto:${contact.email}`,
    },
    {
        label: "LinkedIn",
        href: contact.linkedin,
    },
    {
        label: "GitHub",
        href: contact.github,
    },
];

/* ===============================
   Footer Component
================================ */

export default function Footer() {
    return (
        <footer className="bg-india-ink text-vanilla-cream">

            <div className="site-container">

                <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr] md:gap-16">

                    {/* Brand Identity */}
                    <div>

                        <Link
                            href="/#home"
                            aria-label="Beauty & The Backend home"
                            className="inline-block"
                        >
                            <Image
                                src="/brand/monogram.svg"
                                alt="Beauty & The Backend"
                                width={160}
                                height={95}
                                className="mb-4 h-auto w-26"
                            />
                        </Link>
                            <h2 className="mb-2 font-heading text-2xl">
                                Beauty &amp; The Backend 
                            </h2>

                            <p className="mb-4 font-pixel text-xl">
                                Pretty{" "}
                                <span className="text-hot-gossip">
                                    damn
                                </span>
                                {" "}functional.
                            </p>

                            <p className="text-sm">
                                Analog soul. Digital brain.
                            </p>

                            <p className="mt-1 text-sm">
                                Calgary, Alberta, Canada
                            </p>
                    </div>

                    {/* Explore */}

                    <nav aria-label="Footer navigation">

                        <h2 className="mb-5 font-pixel text-2xl uppercase text-hocus-pocus">
                            Explore 
                        </h2>

                        <ul className="space-y-3">

                            {exploreLinks.map((link) => (
                                <li key={link.href}>

                                    <Link
                                        href={link.href}
                                        className="transition-colors hover:text-hot-gossip hover:underline underline-offset-4"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}

                            <li>
                                <a 
                                    href={contact.resume}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-hot-gossip hover:underline underline-offset-4"
                                >
                                    Resume ↗
                                </a>
                            </li>
                        </ul>
                    </nav>

                    {/* Let's Connect */}

                    <div>
                        
                        <h2 className="mb-5 font-pixel text-2xl uppercase text-hocus-pocus">
                            Let's Connect 
                        </h2>

                        <ul className="space-y-3">

                            {socialLinks.map((link) => (
                                <li key={link.label}>

                                    <a 
                                        href={link.href}
                                        target={link.label === "Email" ? undefined : "_blank"}
                                        rel="noopener noreferrer"
                                        className="transition-colors hover:text-hot-gossip hover:underline underline-offset-4"
                                    >
                                        {link.label} ↗
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom */}

                <div className="flex flex-col items-center justify-between gap-4 border-t border-vanilla-cream/30 py-6 text-center text-sm md:flex-row md:text-left">
                   <p>
                        © {new Date().getFullYear()} Beauty &amp; The Backend.
                        All rights reserved.
                    </p> 

                    <p>
                        Designed &amp; developed with tea, vinyl, and a little magic.
                    </p>
                </div>
            </div>
        </footer>
    )
}