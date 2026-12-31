/* ===============================
   Project Type
================================ */

export type Project = {
    slug: string;
    title: string;
    windowTitle: string;
    colour: "pink" | "lavender" | "peach" | "gold";
    description: string;
    technologies: string[];
    image?: string;
    imageAlt?: string;
    featured: boolean;
};

/* ===============================
   Project Type
================================ */

export const projects: Project[] = [
    {
        slug: "picklematch",
        title: "PickleMatch",
        windowTitle: "picklematch.app",
        colour: "peach",
        description: "A private pickleball scheduling platform that matches players based on skill level, availability, and court access.",
        technologies: ["Next.js", "TypeScript", "Supabase",],
        featured: true,
    },
    {
        slug: "kinstellation",
        title: "Kinstellation",
        windowTitle: "kinstellation.app",
        colour: "lavender",
        description: "A connection companion designed to reduce the mental effort of remembering the little things about people we care about.",
        technologies: ["Product Design", "UX", "Prototyping",],
        featured: true, 
    },
    {
        slug: "beauty-and-the-backend",
        title: "Beauty & the Backend",
        windowTitle: "beauty-backend.app",
        colour: "pink",
        description: "A personal brand and digital portfolio exploring the intersection of creative identity, independent publishing, and software development.",
        technologies: ["Branding", "UI/UX", "Next.js",],
        featured: false,
    },
    {
        slug: "dear-you",
        title: "Dear You",
        windowTitle: "dear-you.app",
        colour: "pink",
        description: "A digital love note jar that lets people create and share collections of personal messages for the moments someone needs them most.",
        technologies: ["Next.js", "Supabase", "Tailwind CSS",],
        featured: true,
    }
];