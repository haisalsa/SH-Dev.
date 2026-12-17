
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function SectionHeading({ title, subtitle, link, linkText }) {
    return (
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div>
                <h2 className="fw-bold mb-2">{title}</h2>

                {subtitle && (
                    <p className="text-muted-custom mb-0">
                        {subtitle}
                    </p>
                )}
            </div>

            {link && (
                <Link to={link} className="section-link">
                    {linkText || "View All"}
                    <ArrowRight size={18} className="ms-2" />
                </Link>
            )}
        </div>
    );
}

export default SectionHeading;
