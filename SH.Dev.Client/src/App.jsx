import { Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Pages
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Education from "./pages/public/Education";
import Experience from "./pages/public/Experience";
import Skills from "./pages/public/Skills";
import Projects from "./pages/public/Projects";
import ProjectDetails from "./pages/public/ProjectDetails";
import Resume from "./pages/public/Resume";
import Contact from "./pages/public/Contact";

// Admin Pages
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import ManageProfile from "./pages/admin/ManageProfile";
import ManageEducation from "./pages/admin/ManageEducation";
import ManageExperience from "./pages/admin/ManageExperience";
import ManageSkills from "./pages/admin/ManageSkills";
import ManageProjects from "./pages/admin/ManageProjects";
import ManageResume from "./pages/admin/ManageResume";
import ManageMessages from "./pages/admin/ManageMessages";

import NotFound from "./pages/NotFound";

function App() {
    return (
        <Routes>

            {/* Public Routes */}
            <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/education" element={<Education />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectDetails />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
            </Route>

            {/* Admin Login */}
            <Route path="/admin/login" element={<Login />} />

<Route element={<ProtectedRoute />}>

    <Route path="/admin" element={<AdminLayout />}>

        <Route
            index
            element={<Navigate to="dashboard" replace />}
        />

        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<ManageProfile />} />
        <Route path="education" element={<ManageEducation />} />
        <Route path="experience" element={<ManageExperience />} />
        <Route path="skills" element={<ManageSkills />} />
        <Route path="projects" element={<ManageProjects />} />
        <Route path="resume" element={<ManageResume />} />
        <Route path="messages" element={<ManageMessages />} />

    </Route>

</Route>

            {/* Admin Management Routes */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="profile" element={<ManageProfile />} />
                <Route path="education" element={<ManageEducation />} />
                <Route path="experience" element={<ManageExperience />} />
                <Route path="skills" element={<ManageSkills />} />
                <Route path="projects" element={<ManageProjects />} />
                <Route path="resume" element={<ManageResume />} />
                <Route path="messages" element={<ManageMessages />} />
            </Route>

        </Routes>
    );
}

export default App;
