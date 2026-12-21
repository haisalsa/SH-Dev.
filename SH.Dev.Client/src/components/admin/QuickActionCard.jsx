import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function QuickActionCard({
    title,
    description,
    icon: Icon,
    link,
    accent = "purple",
    newTab = false
}) {

    return (
        <Link
            to={link}
            className={`quick-action-card accent-${accent}`}
            target={newTab ? "_blank" : undefined}
            rel={newTab ? "noopener noreferrer" : undefined}
            aria-label={
                newTab
                    ? `${title} (opens in a new tab)`
                    : title
            }
        >

            <div className="quick-action-header">

                <div className="quick-action-icon">
                    <Icon size={24} />
                </div>

                <ArrowUpRight
                    size={19}
                    className="quick-action-arrow"
                />

            </div>

            <div className="quick-action-content">

                <h3>{title}</h3>

                <p>{description}</p>

            </div>

        </Link>
    );
}

export default QuickActionCard;