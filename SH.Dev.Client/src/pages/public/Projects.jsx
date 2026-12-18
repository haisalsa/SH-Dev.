import { useState } from "react";

import PageHeader from "../../components/PageHeader";
import ProjectCard from "../../components/ProjectCard";
import CategoryFilter from "../../components/CategoryFilter";

import { getProjects } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

function Projects() {
    const [selected, setSelected] = useState("All");

    const { data, loading, error } = useApi(getProjects);

    if (loading) {
        return <LoadingSpinner message="Loading projects..." />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    const publishedProjects = (data ?? [])
        .filter(project => project.isPublished)
        .sort((a, b) =>
            (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
        );

    const categories = [
        "All",
        ...new Set(
            publishedProjects
                .map(project => project.category)
                .filter(Boolean)
        )
    ];

    const activeCategory = categories.includes(selected)
        ? selected
        : "All";

    const filteredProjects =
        activeCategory === "All"
            ? publishedProjects
            : publishedProjects.filter(
                project => project.category === activeCategory
            );

    return (
        <main className="public-page projects-page-new">

            <PageHeader
                title="My Projects"
                subtitle="Little ideas turned into real things, one line of code at a time."
            />

            {/* Category Filter */}

            <div className="projects-filter-wrapper">

                <CategoryFilter
                    categories={categories}
                    selected={activeCategory}
                    onChange={setSelected}
                />

            </div>

            {/* Projects Counter */}

            <div className="projects-summary">

                <p
                    className="projects-count"
                    aria-live="polite"
                >
                    Showing <strong>{filteredProjects.length}</strong>
                    {" "}of {publishedProjects.length} projects
                </p>

                <span className="projects-summary-label">
                    ✧ Made with love & code
                </span>

            </div>

            {/* Projects Grid */}

            {filteredProjects.length > 0 ? (
                <section className="projects-page-grid">

                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}

                </section>
            ) : (
                <div className="timeline-empty">
                    <span>✧</span>
                    <p>No projects found.</p>
                </div>
            )}

            <p className="projects-signature">
                Built with curiosity, patience & a little magic ♡
            </p>

        </main>
    );
}

export default Projects;