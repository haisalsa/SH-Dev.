import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProjectCard from "../ProjectCard";

function FeaturedProjectsSection({ projects }) {
    return (
        <section
            id="projects"
            className="portfolio-section projects-section-new"
        >
            <div className="featured-projects-content">

                <div className="featured-projects-heading">

                    <p className="section-eyebrow">
                        04 — MADE WITH LOVE & CODE
                    </p>

                    <h2 className="portfolio-section-title">
                        Things I've <span>built.</span>
                    </h2>

                    <p className="featured-projects-description">
                        Turning ideas into something real,
                        one line of code at a time.
                    </p>

                </div>

                {projects.length > 0 ? (

                    <div className="featured-projects-grid">

                        {projects.slice(0, 3).map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                            />
                        ))}

                    </div>

                ) : (

                    <div className="featured-projects-empty">
                        <span aria-hidden="true">✧</span>

                        <p>Something exciting is coming soon!</p>
                    </div>

                )}

                <Link
                    to="/projects"
                    className="hero-btn hero-btn-secondary"
                >
                    View All Projects
                    <ArrowRight size={18} />
                </Link>

            </div>
        </section>
    );
}

export default FeaturedProjectsSection;