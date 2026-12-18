function StarNavigation({
    sections,
    activeSection,
    onNavigate
}) {
    return (
        <nav
            className="star-navigation"
            aria-label="Home sections"
        >
            {sections.map((section, index) => (
                <button
                    key={section.id}
                    type="button"
                    className={`star-nav-button ${
                        activeSection === index ? "active" : ""
                    }`}
                    onClick={() => onNavigate(index)}
                    aria-label={`Go to ${section.name}`}
                    aria-current={
                        activeSection === index ? "location" : undefined
                    }
                >
                    <span className="star-nav-label">
                        {section.name}
                    </span>

                    <span className="star-nav-icon" aria-hidden="true">
                        {activeSection === index ? "✦" : "✧"}
                    </span>
                </button>
            ))}
        </nav>
    );
}

export default StarNavigation;