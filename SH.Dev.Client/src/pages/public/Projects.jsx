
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
    .filter(project => project.isPublished);

const categories = [
    "All",
    ...new Set(
        publishedProjects.map(project => project.category)
    )
];

const filteredProjects =
    selected === "All"
        ? publishedProjects
        : publishedProjects.filter(
            project => project.category === selected
        );

    return (
        <main className="container pb-5">
            <PageHeader
                title="My Projects"
                subtitle="Explore the applications and systems I have developed."
            />

            <CategoryFilter
                categories={categories}
                selected={selected}
                onChange={setSelected}
            />

            <p className="text-muted-custom mb-4">
                Showing {filteredProjects.length} projects
            </p>

            <div className="row g-4">
                {filteredProjects.map((project) => (
                    <div
                        className="col-12 col-md-6 col-lg-4"
                        key={project.id}
                    >
                        <ProjectCard project={project} />
                    </div>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <p className="text-muted-custom text-center py-5">
                    No projects found.
                </p>
            )}
        </main>
    );
}

export default Projects;
