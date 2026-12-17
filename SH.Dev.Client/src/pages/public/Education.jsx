
import { GraduationCap } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import TimelineCard from "../../components/TimelineCard";

import { getEducations } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import { formatDateRange } from "../../utils/formatDate";

function Education() {
    const { data, loading, error } = useApi(getEducations);

if (loading) {
    return <LoadingSpinner message="Loading education..." />;
}

if (error) {
    return <ErrorMessage message={error} />;
}

const educations = (data ?? [])
    .filter(education => education.isPublished);
    
    return (
        <main className="container pb-5">
            <PageHeader
                title="Education"
                subtitle="My academic background and learning journey."
            />

            <section className="timeline">
                {educations.map((education) => (
                    <TimelineCard
                        key={education.id}
                        icon={GraduationCap}
                        title={education.qualification}
                        subtitle={education.institution}
                        detail={education.fieldOfStudy}
                        period={formatDateRange(
                            education.startDate,
                            education.endDate
                        )}
                        description={education.description}
                    />
                ))}
            </section>
        </main>
    );
}

export default Education;
