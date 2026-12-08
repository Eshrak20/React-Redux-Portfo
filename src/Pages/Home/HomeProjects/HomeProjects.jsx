
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/SectionHeader/SectionHeader";

import ProjectCarousel from "./ProjectCarousel";

const HomeProjects = ({ projects = [] }) => {
    const featuredProjects = projects.slice(0, 6);

    return (
        <section
            id="projects"
            className="overflow-hidden   dark:bg-background px-5 pt-3 pb-16 sm:px-8 sm:py-20 lg:px-10"
        >
            <div className="mx-auto max-w-7xl">

                <SectionHeader
                    eyebrow="My Work"
                    title="Projects that solve"
                    highlight="real problems."
                    description="A selection of useful products and experiments built with thoughtful engineering."
                    action={(
                      <Link
                        to="/projects"
                        className="
                            group inline-flex min-h-10 shrink-0 items-center
                            gap-2 self-start border border-primary px-4
                            text-sm font-semibold text-primary
                            transition-all duration-300
                            hover:bg-primary hover:text-primary-foreground
                            focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-primary sm:self-auto
                        "
                      >
                        View all projects

                        <ArrowUpRight
                            aria-hidden="true"
                            size={17}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>
                    )}
                />

                {/* Projects */}
                {featuredProjects.length > 0 ? (
                    <ProjectCarousel projects={featuredProjects} />
                ) : (
                    <p className="
                        border border-dashed border-border bg-background
                        px-6 py-10 text-center text-sm text-muted-foreground
                    ">
                        Projects will appear here once they are available.
                    </p>
                )}
            </div>
        </section>
    );
};

export default HomeProjects;
