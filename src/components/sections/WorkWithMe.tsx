import Button from "../ui/Button";
import RetroWindow from "../ui/RetroWindow";
import SectionHeading from "../ui/SectionHeading";
import { contact } from "@/data/contact";

/* ===============================
   Work With Me
================================ */

export default function WorkWithMe() {
    return (
        <section id="contact" className="section-spacing">

            <div className="site-container">

                <div className="relative mx-auto max-w-4xl">

                    {/* Decorative Halftone - Top Left */}

                    <div aria-hidden="true" className="halftone-pattern pointer-events-none absolute -top-6 -left-4 h-40 w-64 max-w-full opacity-40 md:-left-8" />

                    {/* Decorative Halftone - Bottom Right */}

                    <div aria-hidden="true" className="halftone-pattern pointer-events-none absolute -right-4 -bottom-6 h-40 w-64 max-w-full rotate-180 opacity-40 md:-right-8" />

                    {/* Contact Window */}

                    <RetroWindow
                        title="new_project.exe"
                        titleBar="pink"
                        background="lavender"
                        centeredTitle
                        className="relative z-10"
                        contentClassName="px-6 py-10 text-center md:px-12 md:py-12"
                    >
                        <SectionHeading label="Work With Me" alignment="center" className="mb-6">
                            Have something brewing?
                        </SectionHeading>

                        <div className="mx-auto max-w-xl space-y-4 text-lg">

                            <p>
                                From independent businesses to ambitious creative projects, I love helping good ideas find their feet online.
                            </p>

                            <p>
                                Looking for a developer, a creative collaborator, or someone to help you figure out where to start? Let's talk.
                            </p>
                        </div>

                        {/* Contact Buttons */}

                        <div className="mt-8 flex flex-wrap justify-center gap-6">

                            <Button
                                variant="secondary"
                                href={contact.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View My Resume 
                            </Button>

                            <Button variant="peach" href={`mailto:${contact.email}`}>
                                Get In Touch
                            </Button>
                        </div>
                    </RetroWindow>

                    {/* Halftone Mug coming soon */}
                </div>
            </div>
        </section>
    );
}