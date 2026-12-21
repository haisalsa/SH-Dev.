import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PortfolioImage from "../PortfolioImage";

function AboutSection({ profile }) {
  return (
    <section id="about" className="portfolio-section about-section-new">
      <div className="about-content">
        <div className="about-intro">
          <p className="section-eyebrow">02 — GET TO KNOW ME</p>

          <h2 className="portfolio-section-title">
            A little <span>about me.</span>
          </h2>

          <p className="about-description">{profile.aboutMe}</p>

          <Link to="/about" className="hero-btn hero-btn-secondary">
            More About Me
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="about-visual">
          <div className="about-card-back" aria-hidden="true" />

          <div className="about-card-front">
            <PortfolioImage
              src={profile.aboutImageUrl}
              alt={`About ${profile.fullName}`}
              className="about-card-photo"
              fallback={
                <span className="about-card-star" aria-hidden="true">
                  ✦
                </span>
              }
            />

            <span className="about-card-text">HELLO, WORLD!</span>
          </div>

          <span className="about-floating-star" aria-hidden="true">
            ✧
          </span>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
