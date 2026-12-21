import { Link } from "react-router-dom";
import { CalendarDays, ArrowUpRight } from "lucide-react";

function DashboardWelcome() {

    const currentDate = new Date().toLocaleDateString(
        "en-MY",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    return (
        <section className="dashboard-welcome">

            <div className="dashboard-welcome-content">

                <span className="dashboard-eyebrow">
                    ✧ YOUR LITTLE WORKSPACE
                </span>

                <h1>
                    Welcome back, <span>Admin!</span>
                </h1>

                <p>
                    Let's make something wonderful today.
                </p>

                <div className="dashboard-date">

                    <CalendarDays size={18} />

                    <span>{currentDate}</span>

                </div>

                <Link
                    to="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dashboard-preview-button"
                >
                    View Portfolio

                    <ArrowUpRight size={18} />
                </Link>

            </div>

            {/* Decorative Cat */}

            <div
                className="dashboard-welcome-visual"
                aria-hidden="true"
            >

                <div className="dashboard-cat-orbit" />

                <span className="dashboard-sparkle sparkle-top">
                    ✦
                </span>

                <span className="dashboard-sparkle sparkle-bottom">
                    ✧
                </span>

                <svg
                    viewBox="0 0 160 160"
                    className="dashboard-welcome-cat"
                >

                    {/* Cat Head */}

                    <path
                        d="M42 75 L38 30 Q40 24 46 30
                           L65 48 Q80 43 95 48
                           L114 30 Q120 24 122 30
                           L118 75 Q132 119 80 124
                           Q28 119 42 75"
                        fill="var(--primary-color)"
                    />

                    {/* Inner Ears */}

                    <path
                        d="M46 39 L49 64 L60 53
                           M114 39 L111 64 L100 53"
                        fill="var(--accent-color)"
                    />

                    {/* Eyes */}

                    <ellipse
                        cx="63"
                        cy="82"
                        rx="3.5"
                        ry="6"
                        fill="#35304D"
                    />

                    <ellipse
                        cx="97"
                        cy="82"
                        rx="3.5"
                        ry="6"
                        fill="#35304D"
                    />

                    {/* Cheeks */}

                    <ellipse
                        cx="53"
                        cy="95"
                        rx="8"
                        ry="4"
                        fill="var(--accent-color)"
                    />

                    <ellipse
                        cx="107"
                        cy="95"
                        rx="8"
                        ry="4"
                        fill="var(--accent-color)"
                    />

                    {/* Mouth */}

                    <path
                        d="M76 92 L80 96 L84 92
                           M80 96 Q75 104 69 98
                           M80 96 Q85 104 91 98"
                        fill="none"
                        stroke="#35304D"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />

                </svg>

            </div>

        </section>
    );
}

export default DashboardWelcome;