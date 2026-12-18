import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { GitHubIcon } from "../../components/BrandIcons";

import {
    ArrowLeft,
    ExternalLink,
    PlayCircle,
    FolderCode,
    CalendarDays,
    Layers,
    ImageOff
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import SectionHeading from "../../components/SectionHeading";

import { getProjectBySlug } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

function ProjectDetails() {

    const { slug } = useParams();

    const [failedThumbnail, setFailedThumbnail] =
        useState(null);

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
            <main className="public-page project-not-found">

                <span className="project-not-found-icon">
                    ✧
                </span>

                <h1>Project Not Found</h1>

                <p>
                    This project does not exist or is unavailable.
                </p>

                <Link
                    to="/projects"
                    className="hero-btn hero-btn-primary"
                >
                    <ArrowLeft size={18} />
                    Back to Projects
                </Link>

            </main>
        );
    }

    // Temporary fallback until the Year field
    // is added to the backend in Phase 3.

    const projectYear =
        project.year ||
        project.endDate?.slice(0, 4) ||
        project.startDate?.slice(0, 4);

    const images = project.images ?? [];
    const skills = project.skills ?? [];

    return (
        <main className="public-page project-details-page">

            {/* Back Button */}

            <Link
                to="/projects"
                className="project-back-link"
            >
                <ArrowLeft size={18} />
                Back to Projects
            </Link>

            {/* Page Header */}

            <PageHeader
                title={project.title}
                subtitle={project.shortDescription}
            />

            <div className="project-details-layout">

                {/* MAIN CONTENT */}

                <div className="project-details-main">

                    {/* Thumbnail */}

                    <div className="project-cover-new">

                        {project.thumbnailUrl &&
                        failedThumbnail !== project.thumbnailUrl ? (
                            <img
                                src={project.thumbnailUrl}
                                alt={project.title}
                                onError={() =>
                                    setFailedThumbnail(
                                        project.thumbnailUrl
                                    )
                                }
                            />
                        ) : (
                            <div className="project-cover-placeholder">
                                <FolderCode size={80} />
                            </div>
                        )}

                        {project.isFeatured && (
                            <span className="project-cover-featured">
                                ✦ Featured Project
                            </span>
                        )}

                        <span
                            className="project-cover-sparkle"
                            aria-hidden="true"
                        >
                            ✧
                        </span>

                    </div>

                    {/* Project Overview */}

                    <section className="project-overview-new">

                        <SectionHeading
                            title="Project Overview"
                        />

                        <p className="project-overview-description">
                            {project.description}
                        </p>

                    </section>

                    {/* Project Gallery */}

                    {images.length > 0 && (
                        <section className="project-gallery-new">

                            <SectionHeading
                                title="Project Gallery"
                                subtitle="A closer look at the project."
                            />

                            <div className="project-gallery-grid">

                                {images.map((image) => (
                                    <GalleryImage
                                        key={image.id}
                                        image={image}
                                        projectTitle={project.title}
                                    />
                                ))}

                            </div>

                        </section>
                    )}

                </div>

                {/* PROJECT INFORMATION */}

                <aside className="project-information-new">

                    <div className="project-information-heading">

                        <h3>Project Information</h3>

                        <span aria-hidden="true">✧</span>

                    </div>

                    {/* Category */}

                    {project.category && (
                        <div className="project-information-item">

                            <div className="project-information-label">
                                <Layers size={16} />
                                Category
                            </div>

                            <p>{project.category}</p>

                        </div>
                    )}

                    {/* Year */}

                    {projectYear && (
                        <div className="project-information-item">

                            <div className="project-information-label">
                                <CalendarDays size={16} />
                                Year
                            </div>

                            <p>{projectYear}</p>

                        </div>
                    )}

                    {/* Technologies */}

                    {skills.length > 0 && (
                        <div className="project-technologies-new">

                            <h4>Technologies Used</h4>

                            <div className="project-technology-list">

                                {skills.map((skill) => (
                                    <span
                                        className="project-technology-tag"
                                        key={skill.id}
                                    >
                                        {skill.name}
                                    </span>
                                ))}

                            </div>

                        </div>
                    )}

                    {/* Project Links */}

                    <div className="project-external-links">

                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero-btn hero-btn-primary"
                            >
                                <ExternalLink size={18} />
                                Live Demo
                            </a>
                        )}

                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero-btn hero-btn-secondary"
                            >
                                <GitHubIcon size={18} />
                                Source Code
                            </a>
                        )}

                        {project.videoUrl && (
                            <a
                                href={project.videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero-btn hero-btn-secondary"
                            >
                                <PlayCircle size={18} />
                                Watch Demo
                            </a>
                        )}

                    </div>

                </aside>

            </div>

            <p className="project-details-signature">
                Every project tells a little story ♡
            </p>

        </main>
    );
}

/* Reusable Gallery Image */

function GalleryImage({ image, projectTitle }) {

    const [failedUrl, setFailedUrl] = useState(null);

    const available =
        image.imageUrl && failedUrl !== image.imageUrl;

    return (
        <figure className="project-gallery-item">

            {available ? (
                <a
                    href={image.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-gallery-image"
                    aria-label={`View ${image.caption || projectTitle} image`}
                >
                    <img
                        src={image.imageUrl}
                        alt={image.caption || projectTitle}
                        loading="lazy"
                        onError={() =>
                            setFailedUrl(image.imageUrl)
                        }
                    />

                    <span className="gallery-view-icon">
                        <ExternalLink size={18} />
                    </span>
                </a>
            ) : (
                <div className="project-gallery-image gallery-placeholder">
                    <ImageOff size={32} />
                    <span>Image unavailable</span>
                </div>
            )}

            {image.caption && (
                <figcaption>
                    {image.caption}
                </figcaption>
            )}

        </figure>
    );
}

export default ProjectDetails;