import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function StatCard({ title, value, icon: Icon, link }) {

    return (
        <Link
            to={link}
            className="dashboard-stat-card"
            aria-label={`${title}: ${value ?? "Unavailable"}. Manage records`}
        >

            {/* Card Header */}

            <div className="dashboard-stat-header">

                <div className="dashboard-stat-icon">
                    <Icon size={24} />
                </div>

                <span
                    className="dashboard-stat-sparkle"
                    aria-hidden="true"
                >
                    ✧
                </span>

            </div>

            {/* Statistic Information */}

            <div className="dashboard-stat-content">

                <span className="dashboard-stat-value">
                    {value ?? "—"}
                </span>

                <p className="dashboard-stat-title">
                    {title}
                </p>

            </div>

            {/* Card Footer */}

            <div className="dashboard-stat-footer">

                <span>Manage</span>

                <div className="dashboard-stat-arrow">
                    <ArrowUpRight size={17} />
                </div>

            </div>

        </Link>
    );
}

export default StatCard;