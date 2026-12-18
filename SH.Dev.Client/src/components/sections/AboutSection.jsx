import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function AboutSection({ profile }) {
    return (
        <section
            id="about"
            className="portfolio-section about-section-new"
        >
            <div className="about-content">

                <div className="about-intro">

                    <p className="section-eyebrow">
                        02 — GET TO KNOW ME
                    </p>

                    <h2 className="portfolio-section-title">
                        A little <span>about me.</span>
                    </h2>

                    <p className="about-description">
                        {profile.aboutMe}
                    </p>

                    <Link
                        to="/about"
                        className="hero-btn hero-btn-secondary"
                    >
                        More About Me
                        <ArrowRight size={18} />
                    </Link>

                </div>

                <div className="about-visual" aria-hidden="true">

                    <div className="about-card-back" />

                    <div className="about-card-front">

                        <span className="about-card-star">
                            ✦
                        </span>

                        <span className="about-card-text">
                            HELLO, WORLD!
                        </span>

                    </div>

                    <span className="about-floating-star">
                        ✧
                    </span>

                </div>

            </div>
        </section>
    );
}

export default AboutSection;