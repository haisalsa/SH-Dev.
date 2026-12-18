import { useState } from "react";

import PageHeader from "../../components/PageHeader";
import SkillCard from "../../components/SkillCard";
import CategoryFilter from "../../components/CategoryFilter";

import { getSkills } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

function Skills() {
    const [selected, setSelected] = useState("All");

    const { data, loading, error } = useApi(getSkills);

    if (loading) {
        return <LoadingSpinner message="Loading skills..." />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    const skills = (data ?? [])
        .filter(skill => skill.isPublished)
        .sort((a, b) =>
            (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
        );

    const categories = [
        "All",
        ...new Set(
            skills.map(skill => skill.category).filter(Boolean)
        )
    ];

    const activeCategory = categories.includes(selected)
        ? selected
        : "All";

    const filteredSkills =
        activeCategory === "All"
            ? skills
            : skills.filter(
                skill => skill.category === activeCategory
            );

    return (
        <main className="public-page skills-page-new">

            <PageHeader
                title="Technical Skills"
                subtitle="A collection of technologies and tools in my developer journey."
            />

            {/* Category Filter */}

            <div className="skills-filter-wrapper">

                <CategoryFilter
                    categories={categories}
                    selected={activeCategory}
                    onChange={setSelected}
                />

            </div>

            {/* Skills Counter */}

            <div className="skills-summary">

                <p className="skills-count" aria-live="polite">
                    Showing <strong>{filteredSkills.length}</strong>
                    {" "}of {skills.length} skills
                </p>

                <span className="skills-summary-label">
                    ✧ My technical toolbox
                </span>

            </div>

            {/* Skills Grid */}

            {filteredSkills.length > 0 ? (
                <section className="skills-page-grid">

                    {filteredSkills.map((skill) => (
                        <SkillCard
                            key={skill.id}
                            name={skill.name}
                            category={skill.category}
                            iconUrl={skill.iconUrl}
                        />
                    ))}

                </section>
            ) : (
                <div className="timeline-empty">
                    <span>✧</span>
                    <p>No skills found.</p>
                </div>
            )}

            <p className="skills-signature">
                Always curious, always coding ♡
            </p>

        </main>
    );
}

export default Skills;