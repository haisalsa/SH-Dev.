import { Link } from "react-router-dom";
import { ArrowRight, Download, MapPin, Mail } from "lucide-react";
import {
    GitHubIcon,
    LinkedInIcon
} from "../BrandIcons";

function HeroSection({ profile }) {
    return (
        <section id="home" className="portfolio-section hero-section-new">

            <div className="hero-sparkle sparkle-one">✧</div>
            <div className="hero-sparkle sparkle-two">✦</div>
            <div className="hero-sparkle sparkle-three">✧</div>

            <div className="hero-content">

                <div className="hero-intro">

                    <p className="hero-eyebrow">
                        ✧ HELLO, WELCOME TO MY PORTFOLIO
                    </p>

                    <h1 className="hero-name">
                        Hi, I'm <span>{profile.fullName}.</span>
                    </h1>

                    <h2 className="hero-role">
                        {profile.headline}
                    </h2>

                    <p className="hero-bio">
                        {profile.shortBio}
                    </p>

                    {profile.location && (
                        <p className="hero-location">
                            <MapPin size={16} />
                            {profile.location}
                        </p>
                    )}

                    <div className="hero-actions">

                        <Link
                            to="/projects"
                            className="hero-btn hero-btn-primary"
                        >
                            View Projects
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/resume"
                            className="hero-btn hero-btn-secondary"
                        >
                            <Download size={18} />
                            My Resume
                        </Link>

                    </div>

                    {(profile.githubUrl ||
    profile.linkedinUrl ||
    profile.email) && (

    <div className="hero-socials">

        <span className="hero-social-label">
            Find me on
        </span>

        <div className="hero-social-links">

            {profile.githubUrl && (
                <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-link"
                    aria-label="GitHub profile"
                    title="GitHub"
                >
                    <GitHubIcon size={20} />
                </a>
            )}

            {profile.linkedinUrl && (
                <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-link"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                >
                    <LinkedInIcon size={20} />
                </a>
            )}

            {profile.email && (
                <a
                    href={`mailto:${profile.email}`}
                    className="hero-social-link"
                    aria-label="Email me"
                    title="Email"
                >
                    <Mail size={20} />
                </a>
            )}

        </div>

    </div>
)}
                </div>

                <div className="hero-visual">

                    <div className="hero-orbit orbit-one" />
                    <div className="hero-orbit orbit-two" />

                    <div className="hero-avatar">
                        {profile.profileImageUrl ? (
                            <img
                                src={profile.profileImageUrl}
                                alt={profile.fullName}
                            />
                        ) : (
                            <span>SH</span>
                        )}
                    </div>

                    <span className="avatar-sparkle">✦</span>

                </div>

            </div>
        </section>
    );
}

export default HeroSection;