
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Code2,
    ExternalLink,
    PlayCircle,
    FolderCode
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import { useCallback } from "react";
import { getProjectBySlug } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import { formatDateRange } from "../../utils/formatDate";

function ProjectDetails() {
    
const { slug } = useParams();

const fetchProject = useCallback(
    () => getProjectBySlug(slug),
    [slug]
);

const {
    data: project,
    loading,
    error
} = useApi(fetchProject);

if (loading) {
    return <LoadingSpinner message="Loading project..." />;
}

if (error && error !== "No record found.") {
    return <ErrorMessage message={error} />;
}

    if (error || !project || !project.isPublished) {
        return (
            <main className="container py-5 text-center">
                <h1>Project Not Found</h1>

                <p className="text-muted-custom">
                    This project does not exist or is unavailable.
                </p>

                <Link to="/projects" className="btn btn-primary">
                    Back to Projects
                </Link>
            </main>
        );
    }

    const period = formatDateRange(
        project.startDate,
        project.endDate
    );

    return (
        <main className="container pb-5">

            <Link to="/projects" className="section-link mt-4">
                <ArrowLeft size={18} className="me-2" />
                Back to Projects
            </Link>

            <PageHeader
                title={project.title}
                subtitle={project.shortDescription}
            />

            <div className="row g-4">

                {/* Main Content */}
                <div className="col-lg-8">

                    <div className="project-detail-thumbnail mb-4">
                        {project.thumbnailUrl ? (
                            <img
                                src={project.thumbnailUrl}
                                alt={project.title}
                            />
                        ) : (
                            <FolderCode size={80} />
                        )}
                    </div>

                    <h3 className="fw-bold mb-3">
                        Project Overview
                    </h3>

                    <p className="text-muted-custom project-description">
                        {project.description}
                    </p>

                    {project.images.length > 0 && (
                        <section className="mt-5">
                            <h3 className="fw-bold mb-4">
                                Project Gallery
                            </h3>

                            <div className="row g-3">
                                {project.images.map((image) => (
                                    <div
                                        className="col-md-6"
                                        key={image.id}
                                    >
                                        <img
                                            src={image.imageUrl}
                                            alt={image.caption || project.title}
                                            className="gallery-image"
                                            loading="lazy"
                                        />

                                        <p className="text-muted-custom small mt-2">
                                            {image.caption}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Project Information */}
                <div className="col-lg-4">
                    <aside className="project-info-card">
                        <h4 className="fw-bold mb-4">
                            Project Information
                        </h4>

                        <p className="text-muted-custom small mb-1">
                            Category
                        </p>

                        <p>{project.category}</p>

                        <p className="text-muted-custom small mb-1">
                            My Role
                        </p>

                        <p>{project.role}</p>

                        {period && (
                            <>
                                <p className="text-muted-custom small mb-1">
                                    Duration
                                </p>

                                <p>{period}</p>
                            </>
                        )}

                        <hr />

                        <h5 className="mb-3">
                            Technologies Used
                        </h5>

                        <div className="d-flex flex-wrap gap-2 mb-4">
                            {project.skills.map((skill) => (
                                <span
                                    className="technology-tag"
                                    key={skill.id}
                                >
                                    {skill.name}
                                </span>
                            ))}
                        </div>

                        <div className="d-grid gap-2">
                            {project.githubUrl && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline-light"
                                >
                                    <Code2 size={18} className="me-2" />
                                    Source Code
                                </a>
                            )}

                            {project.demoUrl && (
                                <a
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                >
                                    <ExternalLink size={18} className="me-2" />
                                    Live Demo
                                </a>
                            )}

                            {project.videoUrl && (
                                <a
                                    href={project.videoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline-light"
                                >
                                    <PlayCircle size={18} className="me-2" />
                                    Watch Demo
                                </a>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}

export default ProjectDetails;
