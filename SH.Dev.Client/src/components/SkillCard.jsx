
import { Code2 } from "lucide-react";

function SkillCard({ name, category }) {
    return (
        <div className="custom-card">
            <Code2
                size={32}
                color="var(--color-primary)"
                className="mb-3"
            />

            <h4>{name}</h4>

            <p className="text-muted-custom mb-0">
                {category}
            </p>
        </div>
    );
}

export default SkillCard;
