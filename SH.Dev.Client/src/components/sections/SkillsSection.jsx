import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SkillCard from "../SkillCard";

function SkillsSection({ skills }) {
    return (
        <section
            id="skills"
            className="portfolio-section skills-section-new"
        >
            <div className="skills-content">

                <div className="skills-heading">

                    <p className="section-eyebrow">
                        03 — MY TECHNICAL TOOLBOX
                    </p>

                    <h2 className="portfolio-section-title">
                        Things I <span>work with.</span>
                    </h2>

                    <p className="skills-description">
                        A collection of technologies I've
                        learned and used.
                    </p>

                </div>

                <div className="skills-grid">

                    {skills.slice(0, 6).map((skill) => (
                        <SkillCard
                            key={skill.id}
                            name={skill.name}
                            category={skill.category}
                            iconUrl={skill.iconUrl}
                        />
                    ))}

                </div>

                <Link
                    to="/skills"
                    className="hero-btn hero-btn-secondary"
                >
                    View All Skills
                    <ArrowRight size={18} />
                </Link>

            </div>
        </section>
    );
}

export default SkillsSection;