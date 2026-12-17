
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
    .filter(skill => skill.isPublished);

const categories = [
    "All",
    ...new Set(skills.map(skill => skill.category))
];

const filteredSkills =
    selected === "All"
        ? skills
        : skills.filter(skill => skill.category === selected);

    return (
        <main className="container pb-5">
            <PageHeader
                title="Technical Skills"
                subtitle="Technologies and tools I work with."
            />

            <CategoryFilter
                categories={categories}
                selected={selected}
                onChange={setSelected}
            />

            <p className="text-muted-custom mb-4">
                Showing {filteredSkills.length} skills
            </p>

            <div className="row g-4">
                {filteredSkills.map((skill) => (
                    <div
                        className="col-12 col-sm-6 col-lg-4"
                        key={skill.id}
                    >
                        <SkillCard
                            name={skill.name}
                            category={skill.category}
                        />
                    </div>
                ))}
            </div>

            {filteredSkills.length === 0 && (
                <p className="text-muted-custom text-center py-5">
                    No skills found.
                </p>
            )}
        </main>
    );
}

export default Skills;
