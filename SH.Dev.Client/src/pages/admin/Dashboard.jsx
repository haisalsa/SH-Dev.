import {
    Code2,
    FolderCode,
    GraduationCap,
    BriefcaseBusiness,
    FileText,
    Mail,
    User,
    ExternalLink
} from "lucide-react";

import DashboardWelcome from "../../components/admin/DashboardWelcome";
import StatCard from "../../components/admin/StatCard";
import QuickActionCard from "../../components/admin/QuickActionCard";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

import useApi from "../../hooks/useApi";
import { getDashboardStats } from "../../services/adminService";

const quickActions = [
    {
        title: "Edit Profile",
        description: "Update your personal information.",
        icon: User,
        link: "/admin/profile",
        accent: "purple"
    },
    {
        title: "Manage Skills",
        description: "Showcase your technical skills.",
        icon: Code2,
        link: "/admin/skills",
        accent: "pink"
    },
    {
        title: "Manage Projects",
        description: "Update your creative work.",
        icon: FolderCode,
        link: "/admin/projects",
        accent: "purple"
    },
    {
        title: "Manage Resume",
        description: "Keep your resume up to date.",
        icon: FileText,
        link: "/admin/resume",
        accent: "pink"
    },
    {
        title: "View Messages",
        description: "Check your portfolio inbox.",
        icon: Mail,
        link: "/admin/messages",
        accent: "purple"
    },
    {
        title: "View Portfolio",
        description: "Visit your little digital world.",
        icon: ExternalLink,
        link: "/",
        accent: "pink",
        newTab: true
    }
];

function Dashboard() {

    const {
        data,
        loading,
        error
    } = useApi(getDashboardStats);

    if (loading) {
        return (
            <LoadingSpinner
                message="Loading dashboard..."
            />
        );
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    if (!data) {
        return (
            <ErrorMessage
                message="Dashboard statistics are unavailable."
            />
        );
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
        <div className="admin-dashboard-new">

            {/* Welcome Banner */}

            <DashboardWelcome />

            {/* Portfolio Overview */}

            <section className="dashboard-section">

                <div className="dashboard-section-heading">

                    <span className="dashboard-eyebrow">
                        01 — AT A GLANCE
                    </span>

                    <h2>Portfolio Overview</h2>

                    <p>
                        A quick look at your portfolio content.
                    </p>

                </div>

                <div className="dashboard-stat-grid">

                    {statistics.map(stat => (

                        <StatCard
                            key={stat.title}
                            {...stat}
                        />

                    ))}

                </div>

            </section>

            {/* Quick Actions */}

            <section className="dashboard-section">

                <div className="dashboard-section-heading">

                    <span className="dashboard-eyebrow">
                        02 — GET THINGS DONE
                    </span>

                    <h2>
                        Quick Actions

                        <span className="quick-action-heading-sparkle">
                            ✧
                        </span>
                    </h2>

                    <p>
                        A little shortcut to your everyday tasks.
                    </p>

                </div>

                <div className="dashboard-quick-action-grid">

                    {quickActions.map(action => (

                        <QuickActionCard
                            key={action.title}
                            {...action}
                        />

                    ))}

                </div>

            </section>

            {/* Dashboard Signature */}

            <p className="dashboard-signature">
                Managing your little digital world ♡
            </p>

        </div>
    );
}

export default Dashboard;