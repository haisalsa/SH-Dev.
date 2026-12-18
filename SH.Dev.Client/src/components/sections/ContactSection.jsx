import { Link } from "react-router-dom";
import { Mail, FileText, Heart } from "lucide-react";

function ContactSection() {
    return (
        <section
            id="contact"
            className="portfolio-section contact-section-new"
        >
            <div className="contact-content-new">

                {/* Decorative Envelope */}
                <div className="contact-visual" aria-hidden="true">

                    <div className="contact-orbit" />

                    <div className="contact-envelope">
                        <Mail size={72} strokeWidth={1.2} />

                        <Heart
                            size={24}
                            className="contact-envelope-heart"
                        />
                    </div>

                    <span className="contact-sparkle-one">
                        ✦
                    </span>

                    <span className="contact-sparkle-two">
                        ✧
                    </span>

                </div>

                <p className="section-eyebrow">
                    05 — SAY HELLO
                </p>

                <h2 className="portfolio-section-title">
                    Let's create something
                    <br />
                    <span>wonderful together.</span>
                </h2>

                <p className="contact-description-new">
                    Have an opportunity, a project in mind,
                    or just want to say hello?
                    I'd love to hear from you.
                </p>

                <div className="contact-actions-new">

                    <Link
                        to="/contact"
                        className="hero-btn hero-btn-primary"
                    >
                        <Mail size={18} />
                        Get In Touch
                    </Link>

                    <Link
                        to="/resume"
                        className="hero-btn hero-btn-secondary"
                    >
                        <FileText size={18} />
                        View Resume
                    </Link>

                </div>

                <p className="contact-signature">
                    Made with love & a little bit of magic ♡
                </p>

            </div>
        </section>
    );
}

export default ContactSection;