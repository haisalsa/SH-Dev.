
import api from "./api";

export async function getCsrfToken() {
    const response = await api.get("/auth/csrf");
    return response.data.token;
}

export async function login(email, password) {
    const token = await getCsrfToken();

    const response = await api.post(
        "/auth/login",
        { email, password },
        {
            headers: {
                "X-CSRF-TOKEN": token
            }
        }
    );

    return response.data;
}

export async function getCurrentUser() {
    const response = await api.get("/auth/me");
    return response.data;
}

export async function logout() {
    const token = await getCsrfToken();

    await api.post("/auth/logout", null, {
        headers: {
            "X-CSRF-TOKEN": token
        }
    });
}
