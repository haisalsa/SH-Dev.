
import { Link } from "react-router-dom";

function StatCard({ title, value, icon: Icon, link }) {
    return (
        <Link to={link} className="stat-card">
            <div className="stat-icon">
                <Icon size={24} />
            </div>

            <h2 className="fw-bold mt-3 mb-1">
                {value}
            </h2>

            <p className="text-muted-custom mb-0">
                {title}
            </p>
        </Link>
    );
}

export default StatCard;
