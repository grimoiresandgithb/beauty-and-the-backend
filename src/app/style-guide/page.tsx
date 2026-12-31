import Button from "@/components/ui/Button";
import RetroWindow from "@/components/ui/RetroWindow";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export const metadata = {
    title: "Style Guide",
    robots: {
        index: false,
        follow: false,
    },
};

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

export default function StyleGuide() {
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

      <div className="grid items-start gap-10 md:grid-cols-2">

        {/* Availability Window */}
        <RetroWindow title="availability.exe" titleBar="gold" className="w-full max-w-xs" contentClassName="p-4">
          <ul className="list-disc space-y-1 pl-5">
            <li>Open to employment</li>
            <li>Available for freelance work</li>
          </ul>
        </RetroWindow>

        {/* Currently Window */}

        <RetroWindow title="currently.exe" titleBar="pink" className="w-full max-w-sm" contentClassName="p-6">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-4">
            <dt className="font-bold">Building</dt>
            <dd>Dear You</dd>

            <dt className="font-bold">Learning</dt>
            <dd>Godot &amp; GDScript</dd>

            <dt className="font-bold">Reading</dt>
            <dd>Wildwood</dd>

            <dt className="font-bold">Listening to</dt>
            <dd>Currently spinning...</dd>

            <dt className="font-bold">Drinking</dt>
            <dd>A hot cup of tea</dd>

            <dt className="font-bold">Supervised by</dt>
            <dd>Deli</dd>
          </dl>
        </RetroWindow>
      </div>

      {/* Work With Me Window */}

<RetroWindow
  title="new_project.exe"
  titleBar="pink"
  background="lavender"
  centeredTitle
  className="mx-auto mt-16 max-w-4xl"
  contentClassName="px-6 py-10 text-center md:px-12"
>

  <SectionHeading
    label="Work With Me"
    alignment="center"
    className="mb-5"
  >
    Have something brewing?
  </SectionHeading>  

  <div className="mx-auto max-w-xl space-y-3 text-lg">

    <p>
      From independent businesses to ambitious creative
      projects, I love helping good ideas find their
      feet online.
    </p>

    <p>
      Looking for a developer, a creative collaborator,
      or someone to help you figure out where to start?
      Let’s talk.
    </p>

  </div>

  <div className="mt-8 flex flex-wrap justify-center gap-6">

    <Button variant="secondary">
      Explore My Services
    </Button>

    <Button variant="peach">
      Get in Touch
    </Button>

  </div>

</RetroWindow>
    </section>
    {/* Button Component Preview */}

    <section className="mt-16 border-t-2 border-india-ink pt-12">

      <h2 className="mb-8 font-heading text-3xl">
        Buttons 
      </h2>

      <div className="flex flex-wrap items-center gap-6">

        <Button>
          Explore My Projects 
        </Button>

        <Button variant="secondary">
          Get In Touch 
        </Button>

        <Button variant="lavender">
          View All Projects 
        </Button>

        <Button variant="gold">
          Explore the Journal 
        </Button>

        <Button variant="peach">
          Get In Touch
        </Button>
      </div>

      <h3 className="mt-12 mb-6 font-heading text-2xl">
        Button States 
      </h3>

      <div className="flex flex-wrap items-center gap-6">

        <Button disabled>
          Disabled button 
        </Button>

        <Button variant="secondary" href="#top">
          Back to Top ↑
        </Button>

        <Button variant="lavender">
          Resume
        </Button>
      </div>
    </section>

    {/* Section Heading Preview */}

    <section className="mt-16 border-t-2 border-india-ink pt-12">

      <h2 className="mb-10 font-heading text-3xl">
        Section Headings 
      </h2>

      {/* Selected Work */}

<div>

  <SectionHeading
    label="Selected Work"
    className="mb-10"
  >
    Pretty{" "}
    <span className="text-hot-gossip">damn</span>
    {" "}functional.
  </SectionHeading>

  {/* Featured Project Grid */}

  <div
    className="
      grid
      grid-cols-1
      gap-8
      md:grid-cols-2
      lg:grid-cols-3
    "
  >

    {projects
      .filter((project) => project.featured)
      .map((project) => (
        <ProjectCard
          key={project.slug}
          project={project}
        />
      ))}

  </div>

  {/* View All Projects */}

  <div className="mt-12 flex justify-center">

    <Button
      variant="lavender"
      href="/projects"
    >
      View All Projects
    </Button>

  </div>

</div>
    </section>
    </main>
  );
}