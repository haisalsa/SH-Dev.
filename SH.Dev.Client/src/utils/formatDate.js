
export function formatDate(date) {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-GB", {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
    });
}

export function formatDateRange(startDate, endDate) {
    if (!startDate) return "";

    return `${formatDate(startDate)} - ${
        endDate ? formatDate(endDate) : "Present"
    }`;
}
