import { CalendarDays, MapPin, Star } from "lucide-react";

function TimelineCard({
    icon: Icon = Star,
    title,
    subtitle,
    detail,
    period,
    location,
    description
}) {
    return (
        <div className="timeline-item-new">

            {/* Timeline Icon */}

            <div
                className="timeline-icon-new"
                aria-hidden="true"
            >
                <Icon size={24} />
            </div>

            {/* Timeline Card */}

            <article className="timeline-card-new">

                <span
                    className="timeline-sparkle"
                    aria-hidden="true"
                >
                    ✧
                </span>

                {/* Year */}

                {period && (
                    <div className="timeline-period-new">
                        <CalendarDays size={15} />
                        {period}
                    </div>
                )}

                {/* Main Information */}

                <h3 className="timeline-title-new">
                    {title}
                </h3>

                {subtitle && (
                    <h4 className="timeline-subtitle-new">
                        {subtitle}
                    </h4>
                )}

                {detail && (
                    <p className="timeline-detail-new">
                        {detail}
                    </p>
                )}

                {/* Location */}

                {location && (
                    <div className="timeline-location-new">
                        <MapPin size={16} />
                        {location}
                    </div>
                )}

                {/* Description */}

                {description && (
                    <p className="timeline-description-new">
                        {description}
                    </p>
                )}

            </article>

        </div>
    );
}

export default TimelineCard;