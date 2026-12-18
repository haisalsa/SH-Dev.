import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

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
        <nav className="navbar navbar-expand-lg portfolio-navbar sticky-top">
            <div className="container">

                <Link
                    to="/"
                    className="navbar-brand fw-bold"
                    onClick={() => setIsOpen(false)}
                >
                    SH <span>✧</span>
                </Link>

                <div className="d-flex align-items-center gap-2 order-lg-last ms-auto ms-lg-3">

                    <ThemeToggle />

                    <button
                        type="button"
                        className="navbar-toggler"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle navigation"
                        aria-expanded={isOpen}
                        aria-controls="portfolioNavigation"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                </div>

                <div
                    id="portfolioNavigation"
                    className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
                >
                    <ul className="navbar-nav ms-auto gap-lg-2">
                        {navLinks.map((link) => (
                            <li className="nav-item" key={link.path}>
                                <NavLink
                                    to={link.path}
                                    end={link.path === "/"}
                                    className="nav-link"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;