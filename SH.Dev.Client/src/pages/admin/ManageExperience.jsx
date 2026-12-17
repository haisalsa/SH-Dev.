import ManagementPage from "../../components/admin/ManagementPage";
import { experienceConfig } from "../../data/adminConfig";

function ManageExperience() {
    return <ManagementPage key="experience" config={experienceConfig} />;
}

export default ManageExperience;