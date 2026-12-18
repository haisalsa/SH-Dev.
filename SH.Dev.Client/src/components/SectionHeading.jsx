import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function SectionHeading({
    title,
    subtitle,
    link,
    linkText
}) {
    return (
        <div className="section-heading-new">

            <div>

                <h2 className="section-heading-title">

                    <span
                        className="section-heading-sparkle"
                        aria-hidden="true"
                    >
                        ✧
                    </span>

                    {title}

                </h2>

                {subtitle && (
                    <p className="section-heading-subtitle">
                        {subtitle}
                    </p>
                )}

            </div>

            {link && (
                <Link
                    to={link}
                    className="section-heading-link"
                >
                    {linkText || "View All"}
                    <ArrowRight size={18} />
                </Link>
            )}

        </div>
    );
}

export default SectionHeading;