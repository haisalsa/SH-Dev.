import PageHeader from "../../components/PageHeader";

import {
    Monitor,
    Server,
    Database,
    Wrench,
    Users,
    ArrowDown,
    ArrowDownUp,
    Globe,
    LayoutDashboard,
    Lock,
    ShieldCheck,
    KeyRound,
    ClipboardCheck,
    ExternalLink
} from "lucide-react";

import { GitHubIcon } from "../../components/BrandIcons";

const technologyStack = [
    {
        title: "Frontend",
        icon: Monitor,
        description:
            "Responsible for the user interface, responsive design and interactive website experience.",
        technologies: [
            "React",
            "JavaScript",
            "Vite",
            "Bootstrap 5",
            "CSS3",
            "React Router",
            "Axios",
            "Lucide React"
        ]
    },
    {
        title: "Backend",
        icon: Server,
        description:
            "Handles application logic, API requests, authentication and communication with the database.",
        technologies: [
            "C#",
            "ASP.NET Core 10",
            "RESTful API",
            "ASP.NET Core Identity"
        ]
    },
    {
        title: "Database",
        icon: Database,
        description:
            "Stores portfolio information, project records, user accounts and contact messages.",
        technologies: [
            "PostgreSQL 18",
            "Entity Framework Core",
            "SQL"
        ]
    },
    {
        title: "Development Tools",
        icon: Wrench,
        description:
            "Tools used throughout development, testing, debugging and version control.",
        technologies: [
            "Visual Studio Code",
            "Git",
            "GitHub",
            "Postman",
            "npm",
            ".NET CLI"
        ]
    }
];

const websiteFeatures = [
    {
        title: "Public Portfolio",
        icon: Globe,
        description:
            "An interactive platform for visitors to explore my background, skills and development projects.",
        features: [
            "Dynamic portfolio content retrieved from the database",
            "Interactive Home page with section navigation",
            "Light and dark mode with saved theme preference",
            "Education and experience timelines",
            "Skill and project category filtering",
            "Detailed project information and image galleries",
            "Resume viewing and downloading",
            "Contact form and social profile links",
            "Responsive layouts and custom animations"
        ]
    },
    {
        title: "Admin Dashboard",
        icon: LayoutDashboard,
        description:
            "A centralized content management system for maintaining the public portfolio.",
        features: [
            "Admin dashboard and management navigation",
            "Personal profile management",
            "Education and experience management",
            "Technical skill management",
            "Project and gallery management",
            "Resume record management",
            "Contact message management",
            "Content publishing controls",
            "Create, Read, Update and Delete operations"
        ]
    }
];

const securityFeatures = [
    {
        title: "User Authentication",
        icon: Lock,
        description:
            "ASP.NET Core Identity manages administrator authentication and user accounts."
    },
    {
        title: "Role-Based Access",
        icon: ShieldCheck,
        description:
            "Protected administration routes check authentication status and the Admin role."
    },
    {
        title: "CSRF Protection",
        icon: KeyRound,
        description:
            "Anti-forgery tokens are included in protected data-modification requests."
    },
    {
        title: "Data Validation",
        icon: ClipboardCheck,
        description:
            "Input validation and data transfer objects help maintain consistent application data."
    }
];

const developmentJourney = [
    {
        title: "Planning & Environment Setup",
        description:
            "Defined project requirements, selected the technology stack and configured the development environment.",
        status: "Completed"
    },
    {
        title: "Backend & Database Development",
        description:
            "Developed RESTful API endpoints, database models, DTOs and Entity Framework Core migrations.",
        status: "Completed"
    },
    {
        title: "Frontend Development",
        description:
            "Built reusable React components, public pages, API services and dynamic content displays.",
        status: "Completed"
    },
    {
        title: "Authentication & Administration",
        description:
            "Implemented administrator authentication, protected routes and portfolio management modules.",
        status: "Completed"
    },
    {
        title: "Public Portfolio Redesign",
        description:
            "Introduced custom themes, interactive navigation, animations and a consistent visual identity.",
        status: "Completed"
    },
    {
        title: "Admin Dashboard Enhancement",
        description:
            "Improve the administration interface, simplify management forms and introduce direct file uploads.",
        status: "Planned"
    },
    {
        title: "Final Testing & Deployment",
        description:
            "Perform comprehensive testing, resolve remaining issues and prepare the application for production.",
        status: "Planned"
    }
];

function AboutWebsite() {

    return (
        <main className="public-page about-website-page">

            <PageHeader
                title="About This Website"
                subtitle="The technology, functionality and journey behind SH."
            />

            {/* Project Overview */}

            <section className="website-overview">

                <span className="section-eyebrow">
                    01 — BEHIND THE CODE
                </span>

                <h2 className="portfolio-section-title">
                    A little idea, <span>brought to life.</span>
                </h2>

                <p>
                    SH is a personal portfolio website developed
                    from scratch to showcase my education,
                    professional experience, technical skills
                    and software development projects.
                </p>

                <p>
                    Beyond being a digital portfolio, this website
                    serves as a practical full-stack development
                    project that allows me to strengthen my
                    programming skills and gain hands-on experience
                    with modern web technologies.
                </p>

                <p>
                    The system combines a responsive frontend,
                    a RESTful backend API and a relational database,
                    together with an administration dashboard
                    for managing portfolio content.
                </p>

            </section>

            {/* Technology Stack */}

<section className="website-detail-section">

    <div className="website-section-heading">

        <span className="section-eyebrow">
            02 — THE TECH BEHIND SH
        </span>

        <h2 className="portfolio-section-title">
            Technology <span>Stack.</span>
        </h2>

        <p>
            The building blocks behind this portfolio.
        </p>

    </div>

    <div className="website-tech-grid">

        {technologyStack.map((item) => {

            const Icon = item.icon;

            return (
                <article
                    key={item.title}
                    className="website-tech-card"
                >

                    <span
                        className="website-card-sparkle"
                        aria-hidden="true"
                    >
                        ✧
                    </span>

                    <div className="website-tech-icon">
                        <Icon size={28} />
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <div className="website-tech-tags">

                        {item.technologies.map((technology) => (
                            <span
                                key={technology}
                                className="website-tech-tag"
                            >
                                {technology}
                            </span>
                        ))}

                    </div>

                </article>
            );
        })}

    </div>

</section>

{/* System Architecture */}

<section className="website-detail-section">

    <div className="website-section-heading">

        <span className="section-eyebrow">
            03 — HOW IT ALL CONNECTS
        </span>

        <h2 className="portfolio-section-title">
            System <span>Architecture.</span>
        </h2>

        <p>
            Understanding how the different layers
            communicate with each other.
        </p>

    </div>

    <div className="website-architecture">

        <div className="architecture-node">

            <Users size={30} />

            <h3>Website Visitors & Admin</h3>

            <p>Web Browser</p>

        </div>

        <div className="architecture-connector">

            <ArrowDown size={24} />

            <span>User Interaction</span>

        </div>

        <div className="architecture-node">

            <Monitor size={30} />

            <h3>React Frontend</h3>

            <p>
                Public Portfolio & Admin Dashboard
            </p>

        </div>

        <div className="architecture-connector">

            <ArrowDownUp size={24} />

            <span>HTTP Requests & JSON Responses</span>

        </div>

        <div className="architecture-node">

            <Server size={30} />

            <h3>ASP.NET Core REST API</h3>

            <p>
                Application Logic, Authentication
                & Data Processing
            </p>

        </div>

        <div className="architecture-connector">

            <ArrowDownUp size={24} />

            <span>Entity Framework Core</span>

        </div>

        <div className="architecture-node">

            <Database size={30} />

            <h3>PostgreSQL Database</h3>

            <p>Persistent Data Storage</p>

        </div>

    </div>

    <div className="website-architecture-description">

        <p>
            The website follows a three-tier architecture
            consisting of a presentation layer, an
            application layer and a data layer.
        </p>

        <p>
            The React frontend communicates with the
            ASP.NET Core backend through RESTful API
            endpoints using HTTP requests and JSON responses.
            The backend processes these requests and accesses
            the PostgreSQL database through Entity Framework Core.
        </p>

        <p>
            Separating these layers improves maintainability
            and allows the frontend, backend and database
            to be developed and updated independently.
        </p>

    </div>

</section>

{/* Website Functionality */}

<section className="website-detail-section">

    <div className="website-section-heading">

        <span className="section-eyebrow">
            04 — WHAT SH CAN DO
        </span>

        <h2 className="portfolio-section-title">
            Website <span>Functionality.</span>
        </h2>

        <p>
            Exploring the features available to visitors
            and administrators.
        </p>

    </div>

    <div className="website-tech-grid">

        {websiteFeatures.map((item) => {

            const Icon = item.icon;

            return (
                <article
                    key={item.title}
                    className="website-tech-card"
                >

                    <span
                        className="website-card-sparkle"
                        aria-hidden="true"
                    >
                        ✧
                    </span>

                    <div className="website-tech-icon">
                        <Icon size={28} />
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <ul className="website-feature-list">

                        {item.features.map((feature) => (
                            <li key={feature}>

                                <span aria-hidden="true">
                                    ✧
                                </span>

                                {feature}

                            </li>
                        ))}

                    </ul>

                </article>
            );
        })}

    </div>

</section>

{/* Security & Authentication */}

<section className="website-detail-section">

    <div className="website-section-heading">

        <span className="section-eyebrow">
            05 — KEEPING THINGS SAFE
        </span>

        <h2 className="portfolio-section-title">
            Security & <span>Authentication.</span>
        </h2>

        <p>
            Security measures incorporated into
            the application.
        </p>

    </div>

    <div className="website-tech-grid">

        {securityFeatures.map((item) => {

            const Icon = item.icon;

            return (
                <article
                    key={item.title}
                    className="website-tech-card"
                >

                    <div className="website-tech-icon">
                        <Icon size={28} />
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                </article>
            );
        })}

    </div>

</section>

{/* Development Journey */}

<section className="website-detail-section">

    <div className="website-section-heading">

        <span className="section-eyebrow">
            06 — LEARNING BY DOING
        </span>

        <h2 className="portfolio-section-title">
            Development <span>Journey.</span>
        </h2>

        <p>
            From the first line of code to a
            complete full-stack application.
        </p>

    </div>

    <div className="website-journey">

        {developmentJourney.map((item, index) => (

            <article
                key={item.title}
                className="website-journey-item"
            >

                <div className="website-journey-number">

                    {String(index + 1).padStart(2, "0")}

                </div>

                <div className="website-journey-card">

                    <div className="website-journey-heading">

                        <h3>{item.title}</h3>

                        <span
                            className={`website-journey-status ${
                                item.status === "Completed"
                                    ? "completed"
                                    : "planned"
                            }`}
                        >
                            {item.status}
                        </span>

                    </div>

                    <p>{item.description}</p>

                </div>

            </article>

        ))}

    </div>

</section>

{/* Source Code */}

<section className="website-source-section">

    <div className="website-source-icon">
        <GitHubIcon size={36} />
    </div>

    <span className="section-eyebrow">
        07 — BEHIND EVERY LINE OF CODE
    </span>

    <h2 className="portfolio-section-title">
        Made with <span>love & code.</span>
    </h2>

    <p>
        This portfolio represents my passion for
        software development, continuous learning
        and turning ideas into functional applications.
    </p>

    <p>
        Explore the source code, project structure
        and development history on GitHub.
    </p>

    <a
        href=" https://github.com/haisalsa/SH-Dev..git"
        target="_blank"
        rel="noopener noreferrer"
        className="hero-btn hero-btn-primary"
    >
        <GitHubIcon size={20} />

        View Source Code

        <ExternalLink size={16} />
    </a>

    <span className="website-source-signature">
        Built with curiosity, patience & a little magic ♡
    </span>

</section>

        </main>
    );
}

export default AboutWebsite;