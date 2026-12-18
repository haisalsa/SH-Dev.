function ErrorMessage({ message }) {

    function handleRetry() {
        window.location.reload();
    }

    return (
        <div className="error-message-wrapper">

            <div
                className="error-message-new"
                role="alert"
            >

                {/* Sad Cat Illustration */}

                <div
                    className="error-cat-visual"
                    aria-hidden="true"
                >

                    <span className="error-sparkle error-sparkle-one">
                        ✧
                    </span>

                    <span className="error-sparkle error-sparkle-two">
                        ✦
                    </span>

                    <span className="error-cat-exclamation">
                        !
                    </span>

                    <svg
                        viewBox="0 0 160 150"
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

                        {/* Sad Eyes */}

                        <path
                            d="M47 87 Q54 80 61 87
                               M99 87 Q106 80 113 87"
                            fill="none"
                            stroke="var(--text-color)"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />

                        {/* Cheeks */}

                        <ellipse
                            cx="42"
                            cy="101"
                            rx="10"
                            ry="5"
                            fill="var(--accent-color)"
                        />

                        <ellipse
                            cx="118"
                            cy="101"
                            rx="10"
                            ry="5"
                            fill="var(--accent-color)"
                        />

                        {/* Nose */}

                        <path
                            d="M75 96 L85 96 L80 101Z"
                            fill="var(--accent-color)"
                        />

                        {/* Sad Mouth */}

                        <path
                            d="M72 113 Q80 104 88 113"
                            fill="none"
                            stroke="var(--primary-color)"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />

                    </svg>

                </div>

                <p className="section-eyebrow">
                    A LITTLE HICCUP
                </p>

                <h2 className="error-message-title">
                    Something went <span>wrong.</span>
                </h2>

                <div className="error-message-details">
                    {message || "An unexpected error occurred."}
                </div>

                <p className="error-message-description">
                    Please try again in a little while.
                </p>

                <button
                    type="button"
                    className="hero-btn hero-btn-primary"
                    onClick={handleRetry}
                >
                    <span aria-hidden="true">↻</span>
                    Try Again
                </button>

                <p className="error-message-signature">
                    Every little hiccup will pass ♡
                </p>

            </div>

        </div>
    );
}

export default ErrorMessage;