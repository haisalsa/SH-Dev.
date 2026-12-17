import ManagementPage from "../../components/admin/ManagementPage";
import { resumeConfig } from "../../data/adminConfig";

function ManageResume() {
    return <ManagementPage key="resume" config={resumeConfig} />;
}

export default ManageResume;