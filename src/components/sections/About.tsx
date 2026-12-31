import RetroWindow from "../ui/RetroWindow";
import SectionHeading from "../ui/SectionHeading";

/* ===============================
   Currently
================================ */

const currently = [
    {
        label: "Building",
        value: "Beauty & The Backend",
    },
    {
        label: "Learning",
        value: "Godot & GDScript",
    },
    {
        label: "Reading",
        value: "Wildwood",
    },
    {
        label: "Currently spinning...",
        value: "Black Parade 20th Anniversary",
    },
    {
        label: "Supervised by",
        value: "Deli",
    }
];

/* ===============================
   About Section
================================ */

export default function About() {
    return (
        <section
            id="about"
            className="section-spacing border-y-2 border-india-ink bg-hocus-pocus"
        >
            <div className="site-container">

                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

                    {/* Currently Window */}

                    <div className="relative order-2 mx-auto w-full max-w-md lg:order-1">

                        <RetroWindow 
                            title="currently.exe"
                            titleBar="pink"
                            contentClassName="p-5 md:p-7"
                        >
                            <dl className="space-y-5">

                                {currently.map((item) => (
                                    <div 
                                        key={item.label}
                                        className="grid grid-cols-[auto_1fr] items-center gap-4 sm:grid-cols-[8rem_1fr]"
                                    >
                                        <dt className="font-bold">
                                            {item.label}
                                        </dt>

                                        <dd>
                                            {item.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </RetroWindow>
                    </div>

                    {/* About Content */}

                    <div className="order-1 lg:order-2">

                        <SectionHeading
                            label="About Me"
                            labelStyle="paper"
                            className="mb-6"
                        >
                            The human behind the backend.
                        </SectionHeading>

                        <div className="space-y-5 text-lg">

                            <p>
                                Before I started building software, I built
                                communities, produced cabaret shows, and ran 
                                and independent bookstore.
                            </p>

                            <p>
                                Somewhere along the way, I discovered that the things I loved most
                                about those experiences - solving problems, understanding people, and
                                bringing ideas to life - were also the things I loved about technology.
                            </p>

                            <p>
                                I'm an analog soul with a digital brain. I love physical books, vinyl records, handwritten journals, and building
                                technology that gives people more time to enjoy the world away from their screens.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}