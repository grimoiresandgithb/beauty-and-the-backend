import Button from "../ui/Button";
import RetroWindow from "../ui/RetroWindow";
import ScribbleUnderline from "../decorative/ScribbleUnderline";
import PixelSparkle from "../decorative/PixelSparkle";

/* ===============================
   Homepage Hero
================================ */

export default function Hero() {
    return (
        <section
            id="home"
            aria-labelledby="hero-heading"
            className="py-12 md:py-16 lg:py-20"
        >
            <div className="site-container">

                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
                    {/* Hero Introduction */}

                    <div>

                        <p className="mb-4 font-pixel text-xl uppercase leading-tight md:text-2xl">
                            Full-Stack Developer &amp; Creative Technologist
                        </p>

                        <h1
                            id="hero-heading"
                            className="mb-10 font-heading text-5xl leading-tight md:text-6xl xl:text-7xl"
                        >
                        Hey, I’m{" "}
                        <span className="relative inline-block">
                            Alyssa!
                            <ScribbleUnderline />
                        </span>
                        </h1>

                        <p className="mb-5 max-w-lg text-lg leading-relaxed md:text-xl">
                            Former bookseller, lifelong creative, and enthusiastic problem solver.
                            I build web applications that combine thoughtful design, clever
                            functionality, and a little personality.
                        </p>

                        {/* Location */}

                        <div className="mb-10 inline-flex items-center gap-2">

                            <span className="font-semibold">
                                Calgary, Alberta, Canada
                            </span>

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="static size-5 shrink-0 text-hot-gossip"
                                aria-hidden="true"
                            >
                                <path
                                fillRule="evenodd"
                                d="M12 2a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"
                                />
                            </svg>

                        </div>

                        {/* Call to Action */}

                        <div className="flex flex-wrap gap-6">

                            <Button variant="primary" href="#projects">
                                Explore My Projects 
                            </Button>

                            <Button variant="secondary" href="#contact">
                                Get In Touch 
                            </Button>
                        </div>
                    </div>

                    {/* Hero Visual */}

                    <div className="relative mx-auto w-full max-w-md pb-16 lg:max-w-full">

                        {/* Halftone Background */}
                        <div 
                            aria-hidden="true"
                            className="halftone-pattern pointer-events-none absolute top-0 left-0 h-[75%] w-[90%]"
                        />
                        {/* Portrait Placeholder */}
                        
                        <div className="relative ml-auto flex aspect-square w-[88%] items-center justify-center bg-hocus-pocus/30 font-pixel text-2xl uppercase" aria-hidden="true">
                            Halftone Portrait   
                        </div> 

                        <div 
                            aria-hidden="true"
                            className="pointer-events-none absolute top-[25%] right-0 z-10 h-28 w-24"
                        >
                            <PixelSparkle className="absolute top-8 left-1 w-10 text-golden-hour drop-shadow-[3px_3px_0_var(--color-hocus-pocus)]" />
                            <PixelSparkle className="absolute top-0 right-3 w-6 text-golden-hour drop-shadow-[2px_2px_0_war(--color-hocus-pocus)]" />
                            <PixelSparkle className="absolute right-0 bottom-0 w-8 text-golden-hour drop-shadow-[3px_3px_0_var(--color-hocus-pocus)]" />
                        </div>

                        {/* Availability Window */}

                        <RetroWindow
                            title="availability.exe"
                            titleBar="gold"
                            className="absolute bottom-0 left-0 z-10 w-full max-w-72"
                            contentClassName="px-4 py-3"
                        >
                            <ul className="list-disc space-y-1 pl-5">
                                <li>Seeking internship opportunities</li>
                                <li>Open to employment</li>
                                <li>Available for freelance work</li>
                            </ul>
                        </RetroWindow>
                    </div>
                </div>
            </div>
        </section>
    );
}