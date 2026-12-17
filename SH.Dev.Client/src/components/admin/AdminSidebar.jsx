import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { Link, NavLink } from "react-router-dom";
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
    { name: "Dashboard", path: "dashboard", icon: LayoutDashboard },
    { name: "Profile", path: "profile", icon: User },
    { name: "Education", path: "education", icon: GraduationCap },
    { name: "Experience", path: "experience", icon: BriefcaseBusiness },
    { name: "Skills", path: "skills", icon: Code2 },
    { name: "Projects", path: "projects", icon: FolderCode },
    { name: "Resume", path: "resume", icon: FileText },
    { name: "Messages", path: "messages", icon: Mail }
];

function AdminSidebar({ isOpen, onClose }) {
    const { logout } = useAuth();
const navigate = useNavigate();

async function handleLogout() {
    try {
        await logout();

        navigate("/admin/login", {
            replace: true
        });
    } catch (error) {
        console.error(error);
        alert("Unable to log out. Please try again.");
    }
}

    return (
        <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
            <div className="d-flex align-items-center justify-content-between">
                <Link to="/admin/dashboard" className="admin-brand">
                    SH<span>.Dev</span>
                </Link>

                <button
                    className="btn text-light d-lg-none"
                    onClick={onClose}
                    aria-label="Close sidebar"
                >
                    <X size={22} />
                </button>
            </div>

            <p className="admin-menu-label mt-4">
                ADMIN PANEL
            </p>

            <nav className="admin-navigation">
                {menuItems.map(({ name, path, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={`/admin/${path}`}
                        className="admin-nav-link"
                        onClick={onClose}
                    >
                        <Icon size={19} />
                        {name}
                    </NavLink>
                ))}
            </nav>

            <div className="admin-sidebar-bottom">
                <Link
                    to="/"
                    className="admin-nav-link"
                >
                    <ExternalLink size={19} />
                    View Portfolio
                </Link>

                <button
    type="button"
    className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2"
    onClick={handleLogout}
>
    <LogOut size={18} />
    Logout
</button>
            </div>
        </aside>
    );
}

export default AdminSidebar;
