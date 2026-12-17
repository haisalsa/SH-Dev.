
import { BriefcaseBusiness } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import TimelineCard from "../../components/TimelineCard";

import { getExperiences } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import { formatDateRange } from "../../utils/formatDate";

function Experience() {
    const { data, loading, error } = useApi(getExperiences);

if (loading) {
    return <LoadingSpinner message="Loading experience..." />;
}

if (error) {
    return <ErrorMessage message={error} />;
}

const experiences = (data ?? [])
    .filter(experience => experience.isPublished);
    
    return (
        <main className="container pb-5">
            <PageHeader
                title="Experience"
                subtitle="My professional experience and practical learning."
            />

            <section className="timeline">
                {experiences.map((experience) => (
                    <TimelineCard
                        key={experience.id}
                        icon={BriefcaseBusiness}
                        title={experience.position}
                        subtitle={experience.company}
                        detail={experience.employmentType}
                        period={formatDateRange(
                            experience.startDate,
                            experience.endDate
                        )}
                        location={experience.location}
                        description={experience.description}
                    />
                ))}
            </section>
        </main>
    );
}

export default Experience;
