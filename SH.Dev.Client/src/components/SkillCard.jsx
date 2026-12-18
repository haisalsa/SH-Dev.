import { useState } from "react";
import { Code2 } from "lucide-react";

function SkillCard({ name, category, iconUrl }) {
    const [failedIcon, setFailedIcon] = useState(null);

    return (
        <div className="skill-card-new">

            <span className="skill-card-sparkle" aria-hidden="true">
                ✧
            </span>

            <div className="skill-icon-wrapper">

                {iconUrl && failedIcon !== iconUrl ? (
                    <img
                        src={iconUrl}
                        alt=""
                        className="skill-icon-image"
                        onError={() => setFailedIcon(iconUrl)}
                    />
                ) : (
                    <Code2
                        size={30}
                        className="skill-default-icon"
                    />
                )}

            </div>

            <h4 className="skill-card-name">
                {name}
            </h4>

            <p className="skill-card-category">
                {category}
            </p>

        </div>
    );
}

export default SkillCard;