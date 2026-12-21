import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageTitles = {
    "/": "Home",
    "/about": "About",
    "/education": "Education",
    "/experience": "Experience",
    "/skills": "Skills",
    "/projects": "Projects",
    "/resume": "Resume",
    "/contact": "Contact",
    "/about-website": "About This Website",

    "/admin": "Admin Dashboard",
    "/admin/login": "Admin Login",
    "/admin/profile": "Manage Profile",
    "/admin/education": "Manage Education",
    "/admin/experience": "Manage Experience",
    "/admin/skills": "Manage Skills",
    "/admin/projects": "Manage Projects",
    "/admin/resume": "Manage Resume",
    "/admin/messages": "Manage Messages"
};

function PageTitle() {
    const { pathname } = useLocation();

    useEffect(() => {
        const path = pathname.replace(/\/+$/, "") || "/";

        let title = pageTitles[path];

        if (!title && path.startsWith("/projects/")) {
            title = "Project Details";
        }

        document.title = path === "/"
    ? "SH"
    : `SH | ${title ?? "Page Not Found"}`;

    }, [pathname]);

    return null;
}

export default PageTitle;