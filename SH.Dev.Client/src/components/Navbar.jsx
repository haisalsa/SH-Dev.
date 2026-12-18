import { useState, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    const navigate = useNavigate();

    const sparkleClicks = useRef([]);

    function handleSecretShortcut() {

        const now = Date.now();

        sparkleClicks.current = sparkleClicks.current.filter(
            (time) => now - time <= 1000
        );

        sparkleClicks.current.push(now);

        if (sparkleClicks.current.length >= 3) {

            sparkleClicks.current = [];

            setIsOpen(false);

            navigate("/admin");
        }
    }

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Education", path: "/education" },
        { name: "Experience", path: "/experience" },
        { name: "Skills", path: "/skills" },
        { name: "Projects", path: "/projects" },
        { name: "Resume", path: "/resume" },
        { name: "Contact", path: "/contact" }
    ];

    return (
        <nav className="portfolio-header">

            <div className="portfolio-header-inner">

                {/* Branding */}

                <div className="portfolio-brand-group">

                    <div className="portfolio-brand-top">

                        <Link
                            to="/"
                            className="portfolio-brand"
                            onClick={() => setIsOpen(false)}
                        >
                            <span className="brand-name">
                                SH
                            </span>
                        </Link>

                        <button
                            type="button"
                            className="brand-sparkle secret-admin-trigger"
                            onClick={handleSecretShortcut}
                            aria-label="Portfolio sparkle"
                        >
                            ✧
                        </button>

                    </div>

                    <Link
                        to="/"
                        className="brand-subtitle"
                        onClick={() => setIsOpen(false)}
                    >
                        PORTFOLIO
                    </Link>

                </div>

                {/* Navigation */}

                <div
                    id="portfolioNavigation"
                    className={`portfolio-nav-links ${isOpen ? "is-open" : ""}`}
                >
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === "/"}
                            className="portfolio-nav-link"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}

                            <span
                                className="nav-sparkle"
                                aria-hidden="true"
                            >
                                ✦
                            </span>
                        </NavLink>
                    ))}
                </div>

                {/* Header Actions */}

                <div className="portfolio-header-actions">

                    <ThemeToggle />

                    <button
                        type="button"
                        className="portfolio-menu-toggle"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Close navigation" : "Open navigation"}
                        aria-expanded={isOpen}
                        aria-controls="portfolioNavigation"
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;