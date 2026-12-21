import { Link } from "react-router-dom";
import { Mail, Code2 } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { getProfile } from "../services/portfolioService";
import useApi from "../hooks/useApi";

function Footer() {

    const currentYear = new Date().getFullYear();

    const { data: profile } = useApi(getProfile);

    return (
        <footer className="portfolio-footer-new">

            {/* Decorative Divider */}

            <div
                className="footer-decoration"
                aria-hidden="true"
            >
                <span />
                <span className="footer-decoration-star">✦</span>
                <span />
            </div>

            <div className="portfolio-footer-inner">

                {/* Branding */}

                <div className="footer-brand-section">

                    <Link
                        to="/"
                        className="footer-brand-new"
                    >
                        SH <span>✧</span>
                    </Link>

                    <p className="footer-tagline">
                        Made with love & code.
                    </p>

                </div>

                {/* Copyright */}

                <div className="footer-copyright-section">

                    <Link
    to="/about-website"
    className="footer-about-website"
>
    <Code2 size={14} />

    About This Website
</Link>

                    <p className="footer-copyright">
                        © {currentYear} SH. All rights reserved.
                    </p>

                </div>

                {/* Quick Links */}

                <div className="footer-links-new">

                    {profile?.githubUrl && (
                        <a
                            href={profile.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-icon-link"
                            aria-label="GitHub profile"
                            title="GitHub"
                        >
                            <GitHubIcon size={20} />
                        </a>
                    )}

                    {profile?.linkedinUrl && (
                        <a
                            href={profile.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-icon-link"
                            aria-label="LinkedIn profile"
                            title="LinkedIn"
                        >
                            <LinkedInIcon size={20} />
                        </a>
                    )}

                    <Link
                        to="/projects"
                        className="footer-icon-link"
                        aria-label="View projects"
                        title="View projects"
                    >
                        <Code2 size={20} />
                    </Link>

                    <Link
                        to="/contact"
                        className="footer-icon-link"
                        aria-label="Contact me"
                        title="Contact me"
                    >
                        <Mail size={20} />
                    </Link>

                </div>

            </div>

        </footer>
    );
}

export default Footer;