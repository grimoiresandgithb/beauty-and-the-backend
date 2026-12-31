import Image from "next/image";
import Link from "next/link";
import RetroWindow from "../ui/RetroWindow";
import type { Project } from "@/data/projects";

/* ===============================
   Project Card Properties
================================ */

type ProjectCardProps = {
    project: Project;
};

/* ===============================
   Project Card Component
================================ */

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="h-full">

            <RetroWindow 
                title={project.windowTitle}
                titleBar={project.colour}
                className="flex h-full flex-col"
                contentClassName="flex flex-1 flex-col"
            >

                {/* Project Screenshot */}

                <div 
                    className="relative aspect-video overflow-hidden border-b-2 border-india-ink bg-neutral-300">
                        {project.image ? (
                            <Image
                                src={project.image}
                                alt={project.imageAlt ?? project.title}
                                fill
                                className="object-cover"
                                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center font-pixel text-xl uppercase" aria-hidden="true">
                                Project Screenshot 
                            </div>
                        )}
                </div>

                {/* Project Information */}

                <div className="flex flex-1 flex-col p-5">

                    <h3 className="mb-2 font-heading text-2xl">
                        {project.title}
                    </h3>

                    <p className="mb-5 text-base">
                        {project.description}
                    </p>

                    {/* Technologies */}

                    <ul className="mt-auto mb-3 flex flex-wrap gap-x-4 gap-y-1">

                        {project.technologies.map((technology) => (
                            <li key={technology} className="font-pixel text-lg">
                                {technology}
                            </li>
                        ))}
                    </ul>

                    {/* Project Link */}

                    <Link
                        href={`/projects/${project.slug}`}
                        className="w-fit font-bold underline-offset-4 hover:underline"
                    >
                        View Project 
                        <span className="sr-only">
                            {" "}{project.title}
                        </span>
                        <span aria-hidden="true"> →</span>
                    </Link>
                </div>
            </RetroWindow>
        </article>
    );
}