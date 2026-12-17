import ManagementPage from "../../components/admin/ManagementPage";
import { skillConfig } from "../../data/adminConfig";

function ManageSkills() {
    return <ManagementPage key="skills" config={skillConfig} />;
}

export default ManageSkills;