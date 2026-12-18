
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

export function formatYearRange(startDate, endDate) {
    const getYear = (date) => {
        if (!date) return "";

        const match = String(date).match(/^\d{4}/);

        return match ? match[0] : "";
    };

    const startYear = getYear(startDate);
    const endYear = getYear(endDate);

    if (!startYear) {
        return endYear;
    }

    if (!endYear) {
        return `${startYear} — Present`;
    }

    if (startYear === endYear) {
        return startYear;
    }

    return `${startYear} — ${endYear}`;
}