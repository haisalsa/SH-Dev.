import ManagementPage from "../../components/admin/ManagementPage";
import { profileConfig } from "../../data/adminConfig";

function ManageProfile() {
    return <ManagementPage key="profile" config={profileConfig} />;
}

export default ManageProfile;