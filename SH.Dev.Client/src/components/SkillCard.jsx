import { Code2 } from "lucide-react";
import PortfolioImage from "./PortfolioImage";

function SkillCard({ name, category, iconUrl }) {
  return (
    <div className="skill-card-new">
      <span className="skill-card-sparkle" aria-hidden="true">
        ✧
      </span>

      <div className="skill-icon-wrapper">
        <PortfolioImage
          src={iconUrl}
          alt=""
          className="skill-icon-image"
          fallback={<Code2 size={30} className="skill-default-icon" />}
        />
      </div>

      <h4 className="skill-card-name">{name}</h4>

      <p className="skill-card-category">{category}</p>
    </div>
  );
}

export default SkillCard;
