const brandColours = [
  { name: "Vanilla Cream", colour: "bg-vanilla-cream" },
  { name: "India Ink", colour: "bg-india-ink" },
  { name: "Hot Gossip", colour: "bg-hot-gossip" },
  { name: "Hocus Pocus", colour: "bg-hocus-pocus" },
  { name: "Golden Hour", colour: "bg-golden-hour" },
  { name: "Cherry Bomb", colour: "bg-cherry-bomb" },
  { name: "Electric Blue", colour: "bg-electric-blue" },
  { name: "Peach Fuzz", colour: "bg-peach-fuzz" },
];

export default function Home() {
  return (
    <main className="site-container py-16">
      <h1 className="mb-2 font-heading text-5xl">
        Beauty &amp; The Backend 
      </h1>

      <p className="mb-12 font-pixel text-3xl">
        Pretty <span className="text-hot-gossip">damn</span> functional.
      </p>

      <h2 className="mb-6 font-heading text-3xl">
        Brand Colours
      </h2>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {brandColours.map(({ name, colour }) => (
          <div key={name}>
            <div
              className={`${colour} h-32 border-2 border-india-ink`}
            />

            <p className="mt-2 font-bold">{name}</p>
          </div>
        ))}
      </div>

      {/* Typography Preview */}

      <section className="mt-16 border-t-2 border-india-ink pt-12">

        <h2 className="mb-8 font-heading text-3xl">
          Typography 
        </h2>

        <div className="space-y-10">

          {/* Hero Heading */}

          <div>
            <p className="mb-2 font-pixel text-xl uppercase">
              Caprasimo - Hero Heading 
            </p>

            <h1 className="font-heading text-6xl">
              Hey, I'm Alyssa!
            </h1>
          </div>

          {/* Section Heading */}

          <div>
            <p className="mb-2 font-pixel text-xl uppercase">
              Caprasimo - Section Heading 
            </p>

            <h2 className="font-heading text-4xl">
              Pretty <span className="text-hot-gossip">damn</span> functional.
            </h2>
          </div>

          {/* Subheading */}
          <div>
            <p className="mb-2 font-pixel text-xl uppercase">
              Caprasimo - Subheading 
            </p>

            <h3 className="font-heading text-2xl">
              The human behind the backend.
            </h3>
          </div>

          {/* Pixel Typography */}

          <div>
            <p className="mb-2 text-sm font-bold">
              VT323 - Section Labels
            </p>

            <p className="font-pixel text-2xl uppercase">
              Full-Stack Developer &amp; Creative Technologist 
            </p>

            <p className="font-pixel text-2xl">
              currently.exe 
            </p>
          </div>

          {/* Body Typography */}
          <div>
            <p className="mb-2 font-pixel text-xl uppercase">
              Nunito - Body Text 
            </p>

            <p className="max-w-xl font-body text-lg leading-relaxed">
              Former bookseller, lifelong creative, and enthusiastic 
              problem solver. I build web applications that combine
              thoughtful design, clever functionality, and a little personality.
            </p>
          </div>

          {/* Script Typography */}
          <div>
            <p className="mb-2 font-pixel text-xl uppercase">
              Lobster Two - Decorative Script
            </p>

            <p className="font-script text-4xl">
              A little glamour, a lot of logic. 
            </p>
          </div>

          {/* Caption Typography */}

          <div>
            <p className="mb-2 font-pixel text-xl uppercase">
              Nunito Bold - Captions &amp; Buttons 
            </p>

            <p className="font-body text-base font-bold">
              Explore My Projects →
            </p>
          </div>
        </div>
      </section>

      {/* Borders and Shadows */}

<section className="mt-16 border-t-2 border-india-ink pt-12">
  <h2 className="mb-8 font-heading text-3xl">
    Borders &amp; Shadows
  </h2>

  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

    {[
      { name: "Small Retro", shadow: "shadow-retro-sm" },
      { name: "Standard Retro", shadow: "shadow-retro" },
      { name: "Large Retro", shadow: "shadow-retro-lg" },
      { name: "Window", shadow: "shadow-window" },
      { name: "Paper", shadow: "shadow-paper" },
      { name: "Border Only", shadow: "shadow-none" },
    ].map(({ name, shadow }) => (
      <div
        key={name}
        className={`border-2 border-india-ink bg-vanilla-cream p-8 ${shadow}`}
      >
        <p className="text-center font-bold">{name}</p>
      </div>
    ))}

  </div>
</section>

{/* Retro Window Preview */}

<section className="mt-16 border-t-2 border-india-ink pt-12">
  <h2 className="mb-8 font-heading text-3xl">
    Retro Windows
  </h2>

  <div className="max-w-xs border-2 border-india-ink bg-vanilla-cream shadow-window">

    {/* Window Title Bar */}

    <div className="flex items-center justify-between border-b-2 border-india-ink bg-golden-hour px-3 py-1">

      <span className="font-pixel text-xl">
        availability.exe
      </span>

      <div className="flex gap-2" aria-hidden="true">
        <span className="size-3 rounded-full bg-india-ink" />
        <span className="size-3 rounded-full bg-india-ink" />
        <span className="size-3 rounded-full bg-india-ink" />
      </div>

    </div>

    {/* Window Content */}

    <div className="p-4">
      <ul className="list-disc space-y-1 pl-5">
        <li>Open to employment</li>
        <li>Available for freelance work</li>
      </ul>
    </div>

  </div>
</section>
    </main>
  );
}