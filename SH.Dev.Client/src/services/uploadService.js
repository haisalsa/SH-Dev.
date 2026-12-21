import api from "./api";

export async function uploadFile(category, file) {
    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(
        `/uploads/${category}`,
        formData,
        {
            headers: {
                "Content-Type": undefined,
            },
        }
    );

    return response.data;
}