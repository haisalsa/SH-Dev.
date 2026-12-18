import { useState, useEffect, useRef } from "react";

import StarNavigation from "../../components/StarNavigation";
import SectionControls from "../../components/SectionControls";

import HeroSection from "../../components/sections/HeroSection";
import AboutSection from "../../components/sections/AboutSection";
import SkillsSection from "../../components/sections/SkillsSection";
import FeaturedProjectsSection from "../../components/sections/FeaturedProjectsSection";
import ContactSection from "../../components/sections/ContactSection";

import {
    getProfile,
    getSkills,
    getProjects
} from "../../services/portfolioService";

import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

const homeSections = [
    { id: "home", name: "Welcome" },
    { id: "about", name: "About Me" },
    { id: "skills", name: "Technical Skills" },
    { id: "projects", name: "Featured Projects" },
    { id: "contact", name: "Contact" }
];

function Home() {
    const [activeSection, setActiveSection] = useState(0);

    const scrollContainerRef = useRef(null);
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
    
    function navigateToSection(index) {

    if (index < 0 || index >= homeSections.length) {
        return;
    }

    const container = scrollContainerRef.current;

    const section = container?.querySelector(
        `#${homeSections[index].id}`
    );

    if (section) {
        section.scrollIntoView({
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",
            block: "start"
        });
    }
}

useEffect(() => {

    if (loading || error) return;

    const container = scrollContainerRef.current;

    if (!container) return;

    function handleScroll() {

        const containerTop =
            container.getBoundingClientRect().top;

        let closestIndex = 0;
        let closestDistance = Infinity;

        homeSections.forEach((section, index) => {

            const element = container.querySelector(
                `#${section.id}`
            );

            if (!element) return;

            const distance = Math.abs(
                element.getBoundingClientRect().top -
                containerTop
            );

            if (distance < closestDistance) {
                closestDistance = distance;
                closestIndex = index;
            }
        });

        setActiveSection(closestIndex);
    }

    container.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();

    return () => {
        container.removeEventListener("scroll", handleScroll);
    };

}, [loading, error]);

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
        <main
    ref={scrollContainerRef}
    className="portfolio-home home-scroll-container"
    data-active-section={homeSections[activeSection].id}
    tabIndex={0}
    aria-label="Portfolio home sections"
>

            {/* Section 1: Hero */}
            <HeroSection profile={profile} />

            {/* Section 2: About */}
            <AboutSection profile={profile} />

            {/* Section 3: Skills */}
            <SkillsSection skills={skills} />

            {/* Section 4: Featured Projects */}
            <FeaturedProjectsSection projects={featuredProjects} />

            {/* Section 5: Contact */}
            <ContactSection />

          {/* Interactive Star Navigation */}
<StarNavigation
    sections={homeSections}
    activeSection={activeSection}
    onNavigate={navigateToSection}
/>

{/* Section Counter and Arrows */}
<SectionControls
    activeSection={activeSection}
    totalSections={homeSections.length}
    onNavigate={navigateToSection}
/>

        </main>
    );
}

export default Home;