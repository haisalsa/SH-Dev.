import { ChevronUp, ChevronDown } from "lucide-react";

function SectionControls({
    activeSection,
    totalSections,
    onNavigate
}) {
    return (
        <div className="section-controls">

            {/*<div className="section-counter">
                <span className="current-section">
                    {String(activeSection + 1).padStart(2, "0")}
                </span>

                <span className="counter-divider">/</span>

                <span className="total-sections">
                    {String(totalSections).padStart(2, "0")}
                </span>
            </div>*/}

            <div>    
            </div>

            <div className="section-arrows">

                <button
                    type="button"
                    className="section-arrow"
                    onClick={() => onNavigate(activeSection - 1)}
                    disabled={activeSection === 0}
                    aria-label="Previous section"
                >
                    <ChevronUp size={22} />
                </button>

                <button
                    type="button"
                    className="section-arrow"
                    onClick={() => onNavigate(activeSection + 1)}
                    disabled={activeSection === totalSections - 1}
                    aria-label="Next section"
                >
                    <ChevronDown size={22} />
                </button>

            </div>

        </div>
    );
}

export default SectionControls;