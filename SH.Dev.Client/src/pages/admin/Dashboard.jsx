
import { Link } from "react-router-dom";

import {
    Code2,
    FolderCode,
    GraduationCap,
    BriefcaseBusiness,
    FileText,
    Mail,
    User,
    ArrowRight
} from "lucide-react";

import StatCard from "../../components/admin/StatCard";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

import useApi from "../../hooks/useApi";
import { getDashboardStats } from "../../services/adminService";

function Dashboard() {
    const {
        data,
        loading,
        error
    } = useApi(getDashboardStats);

    if (loading) {
        return <LoadingSpinner message="Loading dashboard..." />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    const statistics = [
        {
            title: "Total Skills",
            value: data.totalSkills,
            icon: Code2,
            link: "/admin/skills"
        },
        {
            title: "Total Projects",
            value: data.totalProjects,
            icon: FolderCode,
            link: "/admin/projects"
        },
        {
            title: "Education Records",
            value: data.totalEducations,
            icon: GraduationCap,
            link: "/admin/education"
        },
        {
            title: "Experience Records",
            value: data.totalExperiences,
            icon: BriefcaseBusiness,
            link: "/admin/experience"
        },
        {
            title: "Resume Records",
            value: data.totalResumes,
            icon: FileText,
            link: "/admin/resume"
        },
        {
            title: "Unread Messages",
            value: data.unreadMessages,
            icon: Mail,
            link: "/admin/messages"
        }
    ];

    return (
        <>
            <div className="mb-4">
                <h1 className="fw-bold">Dashboard</h1>

                <p className="text-muted-custom">
                    Overview of your portfolio content.
                </p>
            </div>

            <div className="row g-4 mb-5">
                {statistics.map(stat => (
                    <div
                        key={stat.title}
                        className="col-md-6 col-xl-4"
                    >
                        <StatCard {...stat} />
                    </div>
                ))}
            </div>

            <div className="admin-panel">
                <h4 className="mb-4">Quick Actions</h4>

                <div className="row g-3">
                    <div className="col-md-4">
                        <Link
                            to="/admin/profile"
                            className="quick-action"
                        >
                            <User size={22} />
                            Edit Profile
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="col-md-4">
                        <Link
                            to="/admin/projects"
                            className="quick-action"
                        >
                            <FolderCode size={22} />
                            Manage Projects
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="col-md-4">
                        <Link
                            to="/admin/messages"
                            className="quick-action"
                        >
                            <Mail size={22} />
                            View Messages
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Dashboard;
