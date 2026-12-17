
export default function formatFormData(form, config) {
    const data = { ...form };

    for (const field of config.fields) {
        const name = field.name;

        if (
            (field.type === "url" ||
                field.type === "date") &&
            data[name] === "" &&
            !field.required
        ) {
            data[name] = null;
        }

        if (field.type === "number") {
            data[name] = Number(data[name] ?? 0);
        }

        if (field.type === "checkbox") {
            data[name] = Boolean(data[name]);
        }
    }

    return data;
}
