export default function formatFormData(form, config) {
  const data = { ...form };

  for (const field of config.fields) {
    const name = field.name;

    if (
      (field.type === "url" ||
        field.type === "date" ||
        field.type === "upload") &&
      data[name] === "" &&
      !field.required
    ) {
      data[name] = null;
    }

    if (field.type === "number") {
      data[name] = Number(data[name] ?? 0);
    }

    if (field.type === "year") {
      data[name] =
        data[name] === "" || data[name] == null ? null : Number(data[name]);
    }

    if (field.type === "category") {
      data[name] = String(data[name] ?? "").trim();
    }

    if (field.type === "checkbox") {
      data[name] = Boolean(data[name]);
    }
  }

  return data;
}
