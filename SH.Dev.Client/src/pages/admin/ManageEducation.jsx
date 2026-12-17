import ManagementPage from "../../components/admin/ManagementPage";
import { educationConfig } from "../../data/adminConfig";

function ManageEducation() {
    return <ManagementPage key="education" config={educationConfig} />;
}

export default ManageEducation;