
import api from "./api";

export async function getProfile() {
    const response = await api.get("/profile");
    return response.data;
}

export async function getSkills() {
    const response = await api.get("/skills");
    return response.data;
}

export async function getEducations() {
    const response = await api.get("/educations");
    return response.data;
}

export async function getExperiences() {
    const response = await api.get("/experiences");
    return response.data;
}

export async function getProjects() {
    const response = await api.get("/projects");
    return response.data;
}

export async function getProjectBySlug(slug) {
    const response = await api.get(
        `/projects/slug/${encodeURIComponent(slug)}`
    );

    return response.data;
}

export async function getActiveResume() {
    const response = await api.get("/resumes/active");
    return response.data;
}

export async function sendContactMessage(data) {
    const response = await api.post(
        "/contactmessages",
        data
    );

    return response.data;
}
