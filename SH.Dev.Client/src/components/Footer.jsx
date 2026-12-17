
import { Link } from "react-router-dom";
import { Mail, Code2 } from "lucide-react";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="portfolio-footer py-4">
            <div className="container">
                <div className="row align-items-center g-3">
                    <div className="col-md-4 text-center text-md-start">
                        <Link to="/" className="footer-brand fw-bold">
                            SH<span>.Dev</span>
                        </Link>

                        <p className="text-muted-custom small mb-0">
                            Building through code.
                        </p>
                    </div>

                    <div className="col-md-4 text-center">
                        <p className="text-muted-custom small mb-0">
                            © {currentYear} SH.Dev.
                            All rights reserved.
                        </p>
                    </div>

                    <div className="col-md-4 d-flex justify-content-center justify-content-md-end gap-3">
                        <Link
                            to="/projects"
                            className="social-link"
                            aria-label="View projects"
                        >
                            <Code2 size={22} />
                        </Link>

                        <Link
                            to="/contact"
                            className="social-link"
                            aria-label="Contact me"
                        >
                            <Mail size={22} />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
