
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

function ContactCTA() {
    return (
        <section className="contact-cta text-center">
            <h2 className="fw-bold mb-3">
                Let's Work Together
            </h2>

            <p className="text-muted-custom mb-4">
                I'm open to new opportunities, collaborations
                and exciting projects.
            </p>

            <Link to="/contact" className="btn btn-primary px-4 py-2">
                <Mail size={18} className="me-2" />
                Contact Me
            </Link>
        </section>
    );
}

export default ContactCTA;
