
import { Link } from "react-router-dom";
import {
    MapPin,
    GraduationCap,
    Code2,
    Download,
    ArrowRight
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
        <main className="container pb-5">
            <PageHeader
                title="About Me"
                subtitle="Get to know more about me and my journey."
            />

            <section className="row align-items-center g-5 mb-5">
                <div className="col-lg-4 d-flex justify-content-center">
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

                <div className="col-lg-8">
                    <h2 className="fw-bold">
                        Hi, I'm {profile.fullName}.
                    </h2>

                    <h4 className="hero-headline">
                        {profile.headline}
                    </h4>

                    <p className="text-muted-custom fs-5">
                        {profile.shortBio}
                    </p>

                    <p className="text-muted-custom">
                        {profile.aboutMe}
                    </p>

                    <Link
                        to="/resume"
                        className="btn btn-primary mt-3"
                    >
                        <Download size={18} className="me-2" />
                        View My Resume
                    </Link>
                </div>
            </section>

            <section className="row g-4 mb-5">
                <div className="col-md-4">
                    <div className="custom-card">
                        <MapPin className="info-icon" size={28} />

                        <h5 className="mt-3">Location</h5>

                        <p className="text-muted-custom mb-0">
                            {profile.location}
                        </p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="custom-card">
                        <GraduationCap
                            className="info-icon"
                            size={28}
                        />

                        <h5 className="mt-3">Education</h5>

                        <p className="text-muted-custom">
                            Computer Science
                        </p>

                        <Link
                            to="/education"
                            className="section-link"
                        >
                            View Education
                            <ArrowRight size={16} className="ms-2" />
                        </Link>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="custom-card">
                        <Code2 className="info-icon" size={28} />

                        <h5 className="mt-3">Specialization</h5>

                        <p className="text-muted-custom">
                            Web and Mobile Development
                        </p>

                        <Link to="/skills" className="section-link">
                            View Skills
                            <ArrowRight size={16} className="ms-2" />
                        </Link>
                    </div>
                </div>
            </section>

            <ContactCTA />
        </main>
    );
}

export default About;
