import { Link } from "react-router-dom";

function NotFound() {
    return (
        <main className="public-page not-found-page-new">

            {/* Decorative Illustration */}

            <div
                className="not-found-visual"
                aria-hidden="true"
            >

                <div className="not-found-orbit" />

                <span className="not-found-sparkle nf-sparkle-one">
                    ✧
                </span>

                <span className="not-found-sparkle nf-sparkle-two">
                    ✦
                </span>

                <span className="not-found-sparkle nf-sparkle-three">
                    ✧
                </span>

                <div className="not-found-number">

                    <span>4</span>

                    <div className="not-found-cat">

                        <span className="not-found-question">
                            ?
                        </span>

                        <svg
                            viewBox="0 0 160 160"
                            xmlns="http://www.w3.org/2000/svg"
                        >

                            {/* Cat Head */}

                            <path
                                d="M25 65 L20 15
                                   Q21 8 30 13
                                   L55 38
                                   Q80 30 105 38
                                   L130 13
                                   Q139 8 140 17
                                   L135 65
                                   Q157 92 135 122
                                   Q120 144 80 144
                                   Q40 144 25 122
                                   Q3 92 25 65Z"
                                fill="var(--card-color)"
                                stroke="var(--primary-color)"
                                strokeWidth="3"
                            />

                            {/* Inner Ears */}

                            <path
                                d="M29 26 L32 56 L50 43Z"
                                fill="var(--accent-color)"
                            />

                            <path
                                d="M131 26 L128 56 L110 43Z"
                                fill="var(--accent-color)"
                            />

                            {/* Eyes */}

                            <ellipse
                                cx="54"
                                cy="89"
                                rx="4"
                                ry="6"
                                fill="var(--text-color)"
                            />

                            <ellipse
                                cx="106"
                                cy="89"
                                rx="4"
                                ry="6"
                                fill="var(--text-color)"
                            />

                            {/* Cheeks */}

                            <ellipse
                                cx="42"
                                cy="104"
                                rx="10"
                                ry="5"
                                fill="var(--accent-color)"
                            />

                            <ellipse
                                cx="118"
                                cy="104"
                                rx="10"
                                ry="5"
                                fill="var(--accent-color)"
                            />

                            {/* Nose */}

                            <path
                                d="M75 99
                                   Q80 94 85 99
                                   L80 104Z"
                                fill="var(--accent-color)"
                            />

                            {/* Mouth */}

                            <path
                                d="M80 104
                                   Q74 114 67 107
                                   M80 104
                                   Q86 114 93 107"
                                fill="none"
                                stroke="var(--primary-color)"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />

                        </svg>

                    </div>

                    <span>4</span>

                </div>

            </div>

            {/* Error Information */}

            <p className="section-eyebrow">
                OOPS! A LITTLE LOST
            </p>

            <h1 className="not-found-title">
                Looks like we got <span>lost.</span>
            </h1>

            <p className="not-found-description">
                Even curious little cats take a wrong turn sometimes.
                The page you're looking for doesn't exist
                or may have been moved.
            </p>

            {/* Navigation Buttons */}

            <div className="not-found-actions">

                <Link
                    to="/"
                    className="hero-btn hero-btn-primary"
                >
                    Back to Home
                </Link>

                <Link
                    to="/projects"
                    className="hero-btn hero-btn-secondary"
                >
                    Explore Projects
                </Link>

            </div>

            <p className="not-found-signature">
                Not all who wander are lost ♡
            </p>

        </main>
    );
}

export default NotFound;