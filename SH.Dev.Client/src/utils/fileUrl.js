export function getFileUrl(fileUrl) {
    if (!fileUrl) {
        return "";
    }

    if (!fileUrl.startsWith("/uploads/")) {
        return fileUrl;
    }

    const apiUrl =
        import.meta.env.VITE_API_URL || "/api";

    const backendUrl = apiUrl.replace(/\/api\/?$/, "");

    return `${backendUrl}${fileUrl}`;
}