
import { CalendarDays, MapPin } from "lucide-react";

function TimelineCard({
    icon: Icon,
    title,
    subtitle,
    detail,
    period,
    location,
    description
}) {
    return (
        <div className="timeline-item">
            <div className="timeline-icon">
                <Icon size={22} />
            </div>

            <article className="custom-card timeline-card">
                <h4 className="fw-bold">{title}</h4>

                <h5 className="timeline-subtitle">
                    {subtitle}
                </h5>

                {detail && (
                    <p className="text-muted-custom">
                        {detail}
                    </p>
                )}

                <div className="d-flex flex-wrap gap-3 mb-3">
                    {period && (
                        <span className="timeline-meta">
                            <CalendarDays size={16} />
                            {period}
                        </span>
                    )}

                    {location && (
                        <span className="timeline-meta">
                            <MapPin size={16} />
                            {location}
                        </span>
                    )}
                </div>

                <p className="text-muted-custom timeline-description mb-0">
                    {description}
                </p>
            </article>
        </div>
    );
}

export default TimelineCard;
