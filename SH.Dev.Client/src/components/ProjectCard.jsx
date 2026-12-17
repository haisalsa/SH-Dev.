
import { Link } from "react-router-dom";
import { FolderCode, ArrowRight } from "lucide-react";

function ProjectCard({ project }) {
    return (
        <article className="custom-card project-card">
            <div className="project-thumbnail">
                {project.thumbnailUrl ? (
                    <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        loading="lazy"
                    />
                ) : (
                    <FolderCode size={48} />
                )}
            </div>

            <div className="project-card-content">
                <span className="project-category">
                    {project.category}
                </span>

                <h4 className="mt-3">{project.title}</h4>

                <p className="text-muted-custom">
                    {project.shortDescription}
                </p>

                <Link
                    to={`/projects/${project.slug}`}
                    className="section-link mt-auto"
                >
                    View Details
                    <ArrowRight size={16} className="ms-2" />
                </Link>
            </div>
        </article>
    );
}

export default ProjectCard;
