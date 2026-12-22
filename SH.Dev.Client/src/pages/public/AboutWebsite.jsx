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
  ExternalLink,
  Cloud,
  Container,
  Gauge,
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
      "Lucide React",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    description:
      "Handles application logic, RESTful API requests, authentication and data processing.",
    technologies: [
      "C#",
      "ASP.NET Core 10",
      "RESTful API",
      "ASP.NET Core Identity",
      "Entity Framework Core",
    ],
  },
  {
    title: "Database",
    icon: Database,
    description:
      "Stores portfolio information, project records, administrator accounts and contact messages.",
    technologies: ["PostgreSQL 18", "Neon", "SQL", "Npgsql"],
  },
  {
    title: "Cloud Storage",
    icon: Cloud,
    description:
      "Provides persistent cloud storage for uploaded portfolio images, skill icons, project galleries and resume documents.",
    technologies: [
      "Neon Object Storage",
      "S3-Compatible Storage",
      "AWS SDK for .NET",
    ],
  },
  {
    title: "Deployment & Hosting",
    icon: Container,
    description:
      "Packages and deploys the full-stack application through a containerized production environment.",
    technologies: [
      "Docker",
      "Render",
      "GitHub",
      "Automatic Deployment",
      "HTTPS",
    ],
  },
  {
    title: "Development Tools",
    icon: Wrench,
    description:
      "Tools used throughout development, testing, debugging and version control.",
    technologies: [
      "Visual Studio 2022",
      "Visual Studio Code",
      "pgAdmin 4",
      "Git",
      "GitHub",
      "Postman",
      "npm",
      ".NET CLI",
    ],
  },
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
      "Responsive layouts and custom animations",
    ],
  },
  {
    title: "Admin Dashboard",
    icon: LayoutDashboard,
    description:
      "A centralized content management system for maintaining the public portfolio.",
    features: [
      "Admin dashboard and management navigation",
      "Personal profile and About page management",
      "Education and experience management",
      "Technical skill management",
      "Project and gallery management",
      "Resume upload and management",
      "Direct image and PDF uploads to cloud storage",
      "Reusable category dropdowns for skills and projects",
      "Case-insensitive category normalization",
      "Contact message management",
      "Content publishing controls",
      "Create, Read, Update and Delete operations",
    ],
  },
];

const securityFeatures = [
  {
    title: "User Authentication",
    icon: Lock,
    description:
      "ASP.NET Core Identity manages administrator authentication and user accounts.",
  },
  {
    title: "Role-Based Access",
    icon: ShieldCheck,
    description:
      "Protected administration routes check authentication status and the Admin role.",
  },
  {
    title: "CSRF Protection",
    icon: KeyRound,
    description:
      "Anti-forgery tokens are included in protected data-modification requests.",
  },
  {
    title: "Data Validation",
    icon: ClipboardCheck,
    description:
      "Input validation and data transfer objects help maintain consistent application data.",
  },
  {
    title: "Secure Communication",
    icon: ShieldCheck,
    description:
      "HTTPS protects communication between website visitors and the production application.",
  },
  {
    title: "Rate Limiting",
    icon: Gauge,
    description:
      "Contact form submissions are rate-limited to help reduce spam and excessive requests.",
  },
];

const developmentJourney = [
  {
    title: "Planning & Environment Setup",
    description:
      "Defined project requirements, selected the technology stack and configured the development environment.",
    status: "Completed",
  },
  {
    title: "Backend & Database Development",
    description:
      "Developed RESTful API endpoints, database models, DTOs and Entity Framework Core migrations.",
    status: "Completed",
  },
  {
    title: "Frontend Development",
    description:
      "Built reusable React components, public pages, API services and dynamic content displays.",
    status: "Completed",
  },
  {
    title: "Authentication & Administration",
    description:
      "Implemented administrator authentication, protected routes and portfolio management modules.",
    status: "Completed",
  },
  {
    title: "Public Portfolio Redesign",
    description:
      "Introduced custom themes, interactive navigation, animations and a consistent visual identity.",
    status: "Completed",
  },
  {
    title: "Admin Dashboard Enhancement",
    description:
      "Redesigned the administration interface, simplified management forms, introduced direct cloud file uploads and implemented reusable category dropdowns.",
    status: "Completed",
  },
  {
    title: "Final Testing & Deployment",
    description:
      "Tested application functionality, responsive layouts and performance, migrated data to Neon and deployed the full-stack application to Render using Docker.",
    status: "Completed",
  },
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
        <span className="section-eyebrow">01 — BEHIND THE CODE</span>

        <h2 className="portfolio-section-title">
          A little idea, <span>brought to life.</span>
        </h2>

        <p>
          SH is a personal portfolio website developed from scratch to showcase
          my education, professional experience, technical skills and software
          development projects.
        </p>

        <p>
          Beyond being a digital portfolio, this website serves as a practical
          full-stack development project that allows me to strengthen my
          programming skills and gain hands-on experience with modern web
          technologies.
        </p>

        <p>
          The system combines a responsive React frontend, an ASP.NET Core
          RESTful API, a cloud-hosted PostgreSQL database and persistent object
          storage, together with an administration dashboard for managing
          portfolio content. The application is containerized using Docker and
          deployed on Render.
        </p>
      </section>

      {/* Technology Stack */}

      <section className="website-detail-section">
        <div className="website-section-heading">
          <span className="section-eyebrow">02 — THE TECH BEHIND SH</span>

          <h2 className="portfolio-section-title">
            Technology <span>Stack.</span>
          </h2>

          <p>The building blocks behind this portfolio.</p>
        </div>

        <div className="website-tech-grid">
          {technologyStack.map((item) => {
            const Icon = item.icon;

            return (
              <article key={item.title} className="website-tech-card">
                <span className="website-card-sparkle" aria-hidden="true">
                  ✧
                </span>

                <div className="website-tech-icon">
                  <Icon size={28} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="website-tech-tags">
                  {item.technologies.map((technology) => (
                    <span key={technology} className="website-tech-tag">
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
          <span className="section-eyebrow">03 — HOW IT ALL CONNECTS</span>

          <h2 className="portfolio-section-title">
            System <span>Architecture.</span>
          </h2>

          <p>
            Understanding how the different layers communicate with each other.
          </p>
        </div>

        <div className="website-architecture">
          <div className="architecture-node">
            <Users size={30} />
            <h3>Website Visitors & Admin</h3>
            <p>Desktop, Tablet & Mobile Browsers</p>
          </div>

          <div className="architecture-connector">
            <ArrowDown size={24} />
            <span>HTTPS Connection</span>
          </div>

          <div className="architecture-node">
            <Container size={30} />
            <h3>Render Cloud Hosting</h3>
            <p>Docker Container & Production Environment</p>
          </div>

          <div className="architecture-connector">
            <ArrowDown size={24} />
            <span>Serves Web Application</span>
          </div>

          <div className="architecture-node">
            <Monitor size={30} />
            <h3>React Frontend</h3>
            <p>Public Portfolio & Admin Dashboard</p>
          </div>

          <div className="architecture-connector">
            <ArrowDownUp size={24} />
            <span>RESTful API Requests & JSON Responses</span>
          </div>

          <div className="architecture-node">
            <Server size={30} />
            <h3>ASP.NET Core 10 REST API</h3>
            <p>Application Logic, Authentication & Data Processing</p>
          </div>

          <div className="architecture-connector">
            <ArrowDownUp size={24} />
            <span>Database & File Storage Operations</span>
          </div>

          <div className="architecture-storage-grid">
            <div className="architecture-node">
              <Database size={30} />
              <h3>Neon PostgreSQL</h3>
              <p>Portfolio Records, Accounts & Contact Messages</p>
            </div>

            <div className="architecture-node">
              <Cloud size={30} />
              <h3>Neon Object Storage</h3>
              <p>Profile Images, Skill Icons, Galleries & PDFs</p>
            </div>
          </div>
        </div>

        <div className="website-architecture-description">
          <p>
            SH follows a three-tier architecture consisting of a presentation
            layer, an application layer and a data layer.
          </p>

          <p>
            The React frontend and ASP.NET Core backend are packaged into a
            Docker container and deployed on Render. Visitors access the
            application through a secure HTTPS connection.
          </p>

          <p>
            The frontend communicates with the backend through RESTful API
            endpoints using HTTP requests and JSON responses. Entity Framework
            Core manages database operations with Neon PostgreSQL.
          </p>

          <p>
            Uploaded images and resume documents are stored separately in Neon
            Object Storage through an S3-compatible interface, allowing files to
            remain available across application redeployments.
          </p>

          <p>
            GitHub and Render automatic deployment simplify application updates,
            while separating application logic, database records and file
            storage improves maintainability.
          </p>
        </div>
      </section>

      {/* Website Functionality */}

      <section className="website-detail-section">
        <div className="website-section-heading">
          <span className="section-eyebrow">04 — WHAT SH CAN DO</span>

          <h2 className="portfolio-section-title">
            Website <span>Functionality.</span>
          </h2>

          <p>
            Exploring the features available to visitors and administrators.
          </p>
        </div>

        <div className="website-tech-grid">
          {websiteFeatures.map((item) => {
            const Icon = item.icon;

            return (
              <article key={item.title} className="website-tech-card">
                <span className="website-card-sparkle" aria-hidden="true">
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
                      <span aria-hidden="true">✧</span>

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
          <span className="section-eyebrow">05 — KEEPING THINGS SAFE</span>

          <h2 className="portfolio-section-title">
            Security & <span>Authentication.</span>
          </h2>

          <p>Security measures incorporated into the application.</p>
        </div>

        <div className="website-tech-grid">
          {securityFeatures.map((item) => {
            const Icon = item.icon;

            return (
              <article key={item.title} className="website-tech-card">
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
          <span className="section-eyebrow">06 — LEARNING BY DOING</span>

          <h2 className="portfolio-section-title">
            Development <span>Journey.</span>
          </h2>

          <p>
            From the first line of code to a complete full-stack application.
          </p>
        </div>

        <div className="website-journey">
          {developmentJourney.map((item, index) => (
            <article key={item.title} className="website-journey-item">
              <div className="website-journey-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="website-journey-card">
                <div className="website-journey-heading">
                  <h3>{item.title}</h3>

                  <span
                    className={`website-journey-status ${
                      item.status === "Completed" ? "completed" : "planned"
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

        <span className="section-eyebrow">07 — BEHIND EVERY LINE OF CODE</span>

        <h2 className="portfolio-section-title">
          Made with <span>love & code.</span>
        </h2>

        <p>
          This portfolio represents my passion for software development,
          continuous learning and turning ideas into functional applications.
        </p>

        <p>
          Explore the source code, project structure and development history on
          GitHub.
        </p>

        <a
          href=" https://github.com/haisalsa/SH-Dev."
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
