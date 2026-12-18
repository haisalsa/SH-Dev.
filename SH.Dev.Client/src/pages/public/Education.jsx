import { GraduationCap } from "lucide-react";

import PageHeader from "../../components/PageHeader";
import TimelineCard from "../../components/TimelineCard";

import { getEducations } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import { formatYearRange } from "../../utils/formatDate";

function Education() {
    const { data, loading, error } = useApi(getEducations);

    if (loading) {
        return <LoadingSpinner message="Loading education..." />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    const educations = (data ?? [])
        .filter(education => education.isPublished)
        .sort((a, b) =>
            new Date(b.startDate) - new Date(a.startDate)
        );

    return (
        <main className="public-page education-page-new">

            <PageHeader
                title="Education"
                subtitle="The journey that shaped who I am today."
            />

            <section className="portfolio-timeline">

                {educations.length > 0 ? (
                    educations.map((education) => (
                        <TimelineCard
                            key={education.id}
                            icon={GraduationCap}
                            title={education.institution}
                            period={formatYearRange(
                                education.startDate,
                                education.endDate
                            )}
                            description={education.description}
                        />
                    ))
                ) : (
                    <div className="timeline-empty">
                        <span>✧</span>
                        <p>No education records available yet.</p>
                    </div>
                )}

            </section>

            <p className="education-signature">
                Always learning, always growing ♡
            </p>

        </main>
    );
}

export default Education;