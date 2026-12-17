import ManagementPage from "../../components/admin/ManagementPage";
import { projectConfig } from "../../data/adminConfig";

function ManageProjects() {
    return <ManagementPage key="projects" config={projectConfig} />;
}

export default ManageProjects;