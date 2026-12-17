import api from "./api";

export async function getRecords(endpoint) {
    const response = await api.get(endpoint);
    return response.data;
}

export async function createRecord(endpoint, data) {
    const response = await api.post(endpoint, data);
    return response.data;
}

export async function updateRecord(endpoint, id, data) {
    await api.put(`${endpoint}/${id}`, data);
}

export async function deleteRecord(endpoint, id) {
    await api.delete(`${endpoint}/${id}`);
}

export async function getAdminProfile() {
    try {
        const response = await api.get("/profile");
        return [response.data];
    } catch (err) {
        if (err.response?.status === 404) {
            return [];
        }

        throw err;
    }
}

export async function updateProfile(data) {
    await api.put("/profile", data);
}

export async function getDashboardStats() {
    const [
        skills,
        projects,
        educations,
        experiences,
        resumes,
        unread
    ] = await Promise.all([
        getRecords("/skills"),
        getRecords("/projects"),
        getRecords("/educations"),
        getRecords("/experiences"),
        getRecords("/resumes"),
        api.get("/contactmessages/unread-count")
    ]);

    return {
        totalSkills: skills.length,
        totalProjects: projects.length,
        totalEducations: educations.length,
        totalExperiences: experiences.length,
        totalResumes: resumes.length,
        unreadMessages: unread.data.count
    };
}

export async function getMessages() {
    const response = await api.get("/contactmessages");
    return response.data;
}

export async function updateMessageStatus(id, isRead) {
    await api.patch(`/contactmessages/${id}/status`, {
        isRead
    });
}

export async function deleteMessage(id) {
    await api.delete(`/contactmessages/${id}`);
}
