function LoadingSpinner({ message = "Loading a little magic..." }) {
    return (
        <div className="cat-loader" role="status" aria-live="polite">

            <svg
                className="cat-loader-svg"
                viewBox="0 0 180 140"
                width="150"
                height="120"
                aria-hidden="true"
            >
                {/* Sparkles */}
                <g className="cat-sparkles" fill="var(--accent-color)">
                    <path d="M25 20 Q28 30 38 33 Q28 36 25 46 Q22 36 12 33 Q22 30 25 20Z" />
                    <path d="M151 53 Q154 63 164 66 Q154 69 151 79 Q148 69 138 66 Q148 63 151 53Z" />
                </g>

                {/* Cat */}
                <g
                    className="cat-body"
                    stroke="var(--primary-color)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                >
                    {/* Tail */}
                    <path
                        className="cat-tail"
                        d="M119 108 Q160 120 151 91 Q147 82 143 88"
                        fill="none"
                        strokeWidth="9"
                    />

                    {/* Body */}
                    <ellipse
                        cx="90"
                        cy="105"
                        rx="35"
                        ry="25"
                        fill="#D9CCFA"
                    />

                    {/* Head and ears */}
                    <path
                        d="M51 54 L48 14 Q49 10 54 15 L77 34 Q90 29 103 34 L127 15 Q132 10 132 17 L129 54 Q141 66 132 82 Q120 98 90 98 Q60 98 48 82 Q39 66 51 54Z"
                        fill="#EDE5FF"
                    />

                    {/* Inner ears */}
                    <path
                        d="M57 26 L60 46 L72 37Z M123 26 L120 46 L108 37Z"
                        fill="#F3C4DC"
                        stroke="none"
                    />

                    {/* Eyes */}
                    <g fill="none" stroke="#53436E">
                        <path d="M62 64 Q68 58 74 64 M106 64 Q112 58 118 64" />
                    </g>

                    {/* Blushing cheeks */}
                    <ellipse
                        cx="61" cy="75" rx="8" ry="4"
                        fill="#E7A9D0" stroke="none"
                    />

                    <ellipse
                        cx="119" cy="75" rx="8" ry="4"
                        fill="#E7A9D0" stroke="none"
                    />

                    {/* Nose */}
                    <path
                        d="M86 71 L94 71 L90 75Z"
                        fill="#E7A9D0"
                        stroke="none"
                    />

                    {/* Mouth */}
                    <path
                        d="M90 75 Q86 82 81 77 M90 75 Q94 82 99 77"
                        fill="none"
                        stroke="#53436E"
                        strokeWidth="2"
                    />

                    {/* Paws */}
                    <ellipse
                        cx="74" cy="125" rx="13" ry="6"
                        fill="#EDE5FF"
                    />

                    <ellipse
                        cx="106" cy="125" rx="13" ry="6"
                        fill="#EDE5FF"
                    />
                </g>
            </svg>

            <p className="cat-loader-message">
                {message}
            </p>

            <div className="cat-loader-dots" aria-hidden="true">
                <span />
                <span />
                <span />
            </div>

        </div>
    );
}

export default LoadingSpinner;