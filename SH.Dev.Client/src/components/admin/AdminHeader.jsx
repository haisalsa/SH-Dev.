import { useLocation } from "react-router-dom";
import { Menu, User } from "lucide-react";

import ThemeToggle from "../ThemeToggle";

const pageTitles = {
    "/admin": "Dashboard",
    "/admin/dashboard": "Dashboard",
    "/admin/profile": "Manage Profile",
    "/admin/education": "Manage Education",
    "/admin/experience": "Manage Experience",
    "/admin/skills": "Manage Skills",
    "/admin/projects": "Manage Projects",
    "/admin/resume": "Manage Resume",
    "/admin/messages": "Messages"
};

function AdminHeader({ isOpen, onMenuClick }) {

    const { pathname } = useLocation();

    const currentPath = pathname.replace(/\/+$/, "");

    const pageTitle =
        pageTitles[currentPath] || "Portfolio Management";

    return (
        <header className="admin-header admin-header-new">

            {/* Left Header */}

            <div className="admin-header-left">

                <button
                    type="button"
                    className="admin-header-menu d-lg-none"
                    onClick={onMenuClick}
                    aria-label="Open sidebar"
                    aria-expanded={isOpen}
                    aria-controls="adminSidebar"
                >
                    <Menu size={24} />
                </button>

                <div className="admin-header-title-group">

                    <span className="admin-header-breadcrumb">
                        SH.Dev / Workspace
                    </span>

                    <div className="admin-header-title">

                        {pageTitle}

                        <span aria-hidden="true">
                            ✧
                        </span>

                    </div>

                </div>

            </div>

            {/* Right Header */}

            <div className="admin-header-right">

                <ThemeToggle />

                <div className="admin-header-divider" />

                <div className="admin-header-account">

                    <div className="admin-header-avatar">

                        <User size={21} />

                    </div>

                    <div className="admin-header-user-info">

                        <span className="admin-header-username">
                            Admin
                        </span>

                        <span className="admin-header-role">
                            Administrator
                        </span>

                    </div>

                </div>

            </div>

        </header>
    );
}

export default AdminHeader;