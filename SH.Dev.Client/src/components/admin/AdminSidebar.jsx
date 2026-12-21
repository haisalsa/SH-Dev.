import { useState } from "react";

import {
    Link,
    NavLink,
    useNavigate
} from "react-router-dom";

import useAuth from "../../hooks/useAuth";

import {
    LayoutDashboard,
    User,
    GraduationCap,
    BriefcaseBusiness,
    Code2,
    FolderCode,
    FileText,
    Mail,
    ExternalLink,
    LogOut,
    X
} from "lucide-react";

const menuItems = [
    {
        name: "Dashboard",
        path: "dashboard",
        icon: LayoutDashboard
    },
    {
        name: "Profile",
        path: "profile",
        icon: User
    },
    {
        name: "Education",
        path: "education",
        icon: GraduationCap
    },
    {
        name: "Experience",
        path: "experience",
        icon: BriefcaseBusiness
    },
    {
        name: "Skills",
        path: "skills",
        icon: Code2
    },
    {
        name: "Projects",
        path: "projects",
        icon: FolderCode
    },
    {
        name: "Resume",
        path: "resume",
        icon: FileText
    },
    {
        name: "Messages",
        path: "messages",
        icon: Mail
    }
];

function AdminSidebar({ isOpen, onClose }) {

    const { logout } = useAuth();

    const navigate = useNavigate();

    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState("");

    async function handleLogout() {

        if (isLoggingOut) return;

        setIsLoggingOut(true);
        setLogoutError("");

        try {

            await logout();

            onClose?.();

            navigate("/admin/login", {
                replace: true
            });

        } catch (error) {

            console.error(error);

            setLogoutError(
                "Unable to log out. Please try again."
            );

        } finally {

            setIsLoggingOut(false);

        }
    }

    return (
        <aside
            id="adminSidebar"
            className={`admin-sidebar admin-sidebar-new ${
                isOpen ? "open" : ""
            }`}
        >

            {/* Sidebar Branding */}

            <div className="admin-sidebar-brand-row">

                <Link
                    to="/admin/dashboard"
                    className="admin-brand-new"
                    onClick={onClose}
                >

                    <span className="admin-brand-name">
                        SH<span>.Dev</span>

                        <span className="admin-brand-sparkle">
                            ✧
                        </span>
                    </span>

                    <span className="admin-brand-subtitle">
                        ADMIN WORKSPACE
                    </span>

                </Link>

                <button
                    type="button"
                    className="admin-sidebar-close d-lg-none"
                    onClick={onClose}
                    aria-label="Close sidebar"
                >
                    <X size={22} />
                </button>

            </div>

            <div className="admin-sidebar-divider" />

            {/* Main Navigation */}

            <p className="admin-menu-label-new">
                WORKSPACE
            </p>

            <nav
                className="admin-navigation-new"
                aria-label="Admin navigation"
            >

                {menuItems.map(({ name, path, icon: Icon }) => (

                    <NavLink
                        key={path}
                        to={`/admin/${path}`}
                        className={({ isActive }) =>
                            `admin-nav-link-new ${
                                isActive ? "active" : ""
                            }`
                        }
                        onClick={onClose}
                    >

                        <Icon size={20} />

                        <span className="admin-nav-name">
                            {name}
                        </span>

                        <span
                            className="admin-nav-sparkle"
                            aria-hidden="true"
                        >
                            ✦
                        </span>

                    </NavLink>

                ))}

            </nav>

            {/* Account Navigation */}

            <div className="admin-sidebar-bottom-new">

                <div className="admin-sidebar-divider" />

                <p className="admin-menu-label-new">
                    ACCOUNT
                </p>

                <Link
                    to="/"
                    className="admin-nav-link-new"
                    onClick={onClose}
                >

                    <ExternalLink size={20} />

                    <span className="admin-nav-name">
                        View Portfolio
                    </span>

                </Link>

                <button
                    type="button"
                    className="admin-logout-button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                >

                    <LogOut size={19} />

                    <span>
                        {isLoggingOut
                            ? "Logging out..."
                            : "Logout"}
                    </span>

                </button>

                {logoutError && (

                    <p
                        className="admin-logout-error"
                        role="alert"
                    >
                        {logoutError}
                    </p>

                )}

                <p className="admin-sidebar-signature">
                    Made with love ♡
                </p>

            </div>

        </aside>
    );
}

export default AdminSidebar;