import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "../projects/ProjectCard";
import { projects } from "@/data/projects";

/* ===============================
   Selected Work
================================ */

export default function SelectedWork() {

    const featuredProjects = projects.filter((project) => project.featured);

    return (
        <section id="projects" className="section-spacing">
            <div className="site-container">

                {/* Section Heading */}

                <SectionHeading label="Selected Work" className="mb-12">
                    Pretty {" "}
                    <span className="text-hot-gossip">
                        damn 
                    </span>
                    {" "} functional. 
                </SectionHeading>

                {/* Project Grid */}

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {featuredProjects.map((project) => (
                        <ProjectCard
                            key={project.slug}
                            project={project}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}