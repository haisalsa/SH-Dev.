import { Link } from "react-router-dom";
import { Mail, Heart, ArrowRight } from "lucide-react";

function ContactCTA() {
    return (
        <section className="contact-cta-new">

            <span
                className="cta-sparkle cta-sparkle-one"
                aria-hidden="true"
            >
                ✧
            </span>

            <span
                className="cta-sparkle cta-sparkle-two"
                aria-hidden="true"
            >
                ✦
            </span>

            <span
                className="cta-sparkle cta-sparkle-three"
                aria-hidden="true"
            >
                ✧
            </span>

            <div className="cta-icon" aria-hidden="true">

                <Mail size={32} />

                <Heart
                    size={14}
                    className="cta-heart"
                />

            </div>

            <p className="section-eyebrow">
                SOMETHING BEAUTIFUL STARTS HERE
            </p>

            <h2 className="cta-title">
                Let's work <span>together.</span>
            </h2>

            <p className="cta-description">
                I'm open to new opportunities,
                collaborations and exciting projects.
            </p>

            <Link
                to="/contact"
                className="hero-btn hero-btn-primary"
            >
                <Mail size={18} />
                Contact Me
                <ArrowRight size={18} />
            </Link>

        </section>
    );
}

export default ContactCTA;