import { useState } from "react";
import { Link } from "react-router-dom";
import { FolderCode, ArrowUpRight } from "lucide-react";

function ProjectCard({ project }) {
    const [failedThumbnail, setFailedThumbnail] = useState(null);

    return (
        <article className="project-card-new">

            {/* Project Thumbnail */}
            <div className="project-thumbnail-new">

                {project.thumbnailUrl &&
                failedThumbnail !== project.thumbnailUrl ? (
                    <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        loading="lazy"
                        onError={() =>
                            setFailedThumbnail(project.thumbnailUrl)
                        }
                    />
                ) : (
                    <div className="project-thumbnail-placeholder">
                        <FolderCode size={48} />
                    </div>
                )}

                {/* Featured Badge */}
                {project.isFeatured && (
                    <span className="project-featured-badge">
                        ✦ Featured
                    </span>
                )}

                <span
                    className="project-thumbnail-sparkle"
                    aria-hidden="true"
                >
                    ✧
                </span>

            </div>

            {/* Project Information */}
            <div className="project-content-new">

                <div className="project-meta-new">

                    {project.category && (
                        <span className="project-category-new">
                            {project.category}
                        </span>
                    )}

                    {project.year && (
                        <span className="project-year-new">
                            {project.year}
                        </span>
                    )}

                </div>

                <h4 className="project-title-new">
                    {project.title}
                </h4>

                <p className="project-description-new">
                    {project.shortDescription}
                </p>

                {/* Project Details Link */}
                <Link
                    to={`/projects/${project.slug}`}
                    className="project-link-new"
                >
                    <span>View Project</span>

                    <span className="project-link-icon">
                        <ArrowUpRight size={18} />
                    </span>
                </Link>

            </div>

        </article>
    );
}

export default ProjectCard;