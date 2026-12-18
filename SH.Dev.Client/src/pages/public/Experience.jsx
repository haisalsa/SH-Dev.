import { BriefcaseBusiness } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import TimelineCard from "../../components/TimelineCard";

import { getExperiences } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import { formatYearRange } from "../../utils/formatDate";

function Experience() {
    const { data, loading, error } = useApi(getExperiences);

    if (loading) {
        return <LoadingSpinner message="Loading experience..." />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    const experiences = (data ?? [])
        .filter(experience => experience.isPublished)
        .sort((a, b) =>
            new Date(b.startDate) - new Date(a.startDate)
        );

    return (
        <main className="public-page experience-page-new">

            <PageHeader
                title="Experience"
                subtitle="My professional journey, one experience at a time."
            />

            <section className="portfolio-timeline">

                {experiences.length > 0 ? (
                    experiences.map((experience) => (
                        <TimelineCard
                            key={experience.id}
                            icon={BriefcaseBusiness}
                            title={experience.position}
                            subtitle={experience.company}
                            detail={experience.employmentType}
                            period={formatYearRange(
                                experience.startDate,
                                experience.endDate
                            )}
                            location={experience.location}
                            description={experience.description}
                        />
                    ))
                ) : (
                    <div className="timeline-empty">
                        <span>✧</span>
                        <p>No experience records available yet.</p>
                    </div>
                )}

            </section>

            <p className="experience-signature">
                Every experience is a step towards something greater ♡
            </p>

        </main>
    );
}

export default Experience;