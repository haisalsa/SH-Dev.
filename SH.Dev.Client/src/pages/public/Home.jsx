
import { Link } from "react-router-dom";
import { ArrowRight, Download, MapPin } from "lucide-react";

import SkillCard from "../../components/SkillCard";
import ProjectCard from "../../components/ProjectCard";
import SectionHeading from "../../components/SectionHeading";
import ContactCTA from "../../components/ContactCTA";

import {
    getProfile,
    getSkills,
    getProjects
} from "../../services/portfolioService";

import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

function Home() {
    
const profileRequest = useApi(getProfile);
const skillsRequest = useApi(getSkills);
const projectsRequest = useApi(getProjects);

const loading =
    profileRequest.loading ||
    skillsRequest.loading ||
    projectsRequest.loading;

const error =
    profileRequest.error ||
    skillsRequest.error ||
    projectsRequest.error;

if (loading) {
    return <LoadingSpinner message="Loading a little magic..." />;
}

if (error) {
    return <ErrorMessage message={error} />;
}

const profile = profileRequest.data;

const skills = (skillsRequest.data ?? [])
    .filter(skill => skill.isPublished);

const projects = (projectsRequest.data ?? [])
    .filter(project => project.isPublished);

const featuredProjects = projects
    .filter(project => project.isFeatured)
    .slice(0, 3);

    return (
        <main className="container">

            {/* Hero Section */}
            <section className="hero-section">
                <div className="row align-items-center g-5">
                    <div className="col-lg-7">
                        <p className="hero-label">
                            HELLO, WELCOME TO MY PORTFOLIO
                        </p>

                        <h1 className="hero-title">
                            Hi, I'm {profile.fullName}.
                        </h1>

                        <h2 className="hero-headline">
                            {profile.headline}
                        </h2>

                        <p className="hero-description">
                            {profile.shortBio}
                        </p>

                        <p className="text-muted-custom">
                            <MapPin size={18} className="me-2" />
                            {profile.location}
                        </p>

                        <div className="d-flex flex-wrap gap-3 mt-4">
                            <Link
                                to="/projects"
                                className="btn btn-primary px-4 py-2"
                            >
                                View Projects
                                <ArrowRight size={18} className="ms-2" />
                            </Link>

                            <Link
                                to="/resume"
                                className="btn btn-outline-light px-4 py-2"
                            >
                                <Download size={18} className="me-2" />
                                My Resume
                            </Link>
                        </div>
                    </div>

                    <div className="col-lg-5 d-flex justify-content-center">
                        <div className="hero-profile">
                            {profile.profileImageUrl ? (
                                <img
                                    src={profile.profileImageUrl}
                                    alt={profile.fullName}
                                />
                            ) : (
                                <span>SH</span>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="home-section">
                <SectionHeading title="About Me" />

                <p className="text-muted-custom fs-5">
                    {profile.aboutMe}
                </p>

                <Link to="/about" className="section-link">
                    More About Me
                    <ArrowRight size={18} className="ms-2" />
                </Link>
            </section>

            {/* Skills Section */}
            <section className="home-section">
                <SectionHeading
                    title="Technical Skills"
                    subtitle="Technologies I work with."
                    link="/skills"
                    linkText="View All Skills"
                />

                <div className="row g-3">
                    {skills.slice(0, 6).map((skill) => (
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
            </section>

            {/* Featured Projects Section */}
            <section className="home-section">
                <SectionHeading
                    title="Featured Projects"
                    subtitle="A selection of my development projects."
                    link="/projects"
                    linkText="View All Projects"
                />

                <div className="row g-4">
                    {featuredProjects.map((project) => (
                        <div
                            className="col-12 col-md-6 col-lg-4"
                            key={project.id}
                        >
                            <ProjectCard project={project} />
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact Section */}
            <section className="home-section">
                <ContactCTA />
            </section>

        </main>
    );
}

export default Home;
