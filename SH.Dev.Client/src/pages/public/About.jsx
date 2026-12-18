import { Link } from "react-router-dom";
import {
    MapPin,
    GraduationCap,
    Code2,
    FileText,
    ArrowRight,
    Mail
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import ContactCTA from "../../components/ContactCTA";

import { getProfile } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

function About() {
    const {
        data: profile,
        loading,
        error
    } = useApi(getProfile);

    if (loading) {
        return <LoadingSpinner message="Loading profile..." />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <main className="public-page about-page-new">

            <PageHeader
                title="About Me"
                subtitle="A little more about who I am and what I do."
            />

            {/* Personal Introduction */}

            <section className="about-page-intro">

                <div className="about-page-portrait">

                    <div className="portrait-back" />

                    <div className="portrait-front">

                        <div className="portrait-image">

                            {profile.aboutImageUrl ||
                            profile.profileImageUrl ? (
                                <img
                                    src={
                                        profile.aboutImageUrl ||
                                        profile.profileImageUrl
                                    }
                                    alt={profile.fullName}
                                />
                            ) : (
                                <span>SH</span>
                            )}

                        </div>

                        <p className="portrait-caption">
                            THAT'S ME ♡
                        </p>

                    </div>

                    <span
                        className="portrait-sparkle-one"
                        aria-hidden="true"
                    >
                        ✦
                    </span>

                    <span
                        className="portrait-sparkle-two"
                        aria-hidden="true"
                    >
                        ✧
                    </span>

                </div>

                <div className="about-page-information">

                    <p className="section-eyebrow">
                        THE GIRL BEHIND THE CODE
                    </p>

                    <h2 className="portfolio-section-title">
                        Hi, I'm <span>{profile.fullName}.</span>
                    </h2>

                    <p className="about-page-headline">
                        {profile.headline}
                    </p>

                    <p className="about-page-bio">
                        {profile.shortBio}
                    </p>

                    <p className="about-page-description">
                        {profile.aboutMe}
                    </p>

                    <div className="about-page-actions">

                        <Link
                            to="/resume"
                            className="hero-btn hero-btn-primary"
                        >
                            <FileText size={18} />
                            View My Resume
                        </Link>

                        <Link
                            to="/contact"
                            className="hero-btn hero-btn-secondary"
                        >
                            <Mail size={18} />
                            Contact Me
                        </Link>

                    </div>

                </div>

            </section>

            {/* Personal Information Cards */}

            <section className="about-info-grid">

                <article className="about-info-card">

                    <span
                        className="about-info-sparkle"
                        aria-hidden="true"
                    >
                        ✧
                    </span>

                    <div className="about-info-icon">
                        <MapPin size={26} />
                    </div>

                    <h3>Location</h3>

                    <p>{profile.location}</p>

                </article>

                <article className="about-info-card">

                    <span
                        className="about-info-sparkle"
                        aria-hidden="true"
                    >
                        ✧
                    </span>

                    <div className="about-info-icon">
                        <GraduationCap size={26} />
                    </div>

                    <h3>Education</h3>

                    <p>Computer Science</p>

                    <Link
                        to="/education"
                        className="about-info-link"
                    >
                        View Education
                        <ArrowRight size={16} />
                    </Link>

                </article>

                <article className="about-info-card">

                    <span
                        className="about-info-sparkle"
                        aria-hidden="true"
                    >
                        ✧
                    </span>

                    <div className="about-info-icon">
                        <Code2 size={26} />
                    </div>

                    <h3>Specialization</h3>

                    <p>Web and Mobile Development</p>

                    <Link
                        to="/skills"
                        className="about-info-link"
                    >
                        View Skills
                        <ArrowRight size={16} />
                    </Link>

                </article>

            </section>

            <ContactCTA />

        </main>
    );
}

export default About;