import { useState, useEffect, useCallback } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";

import {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
  getAdminProfile,
  updateProfile,
} from "../../services/adminService";

import formatFormData from "../../utils/formatFormData";
import LoadingSpinner from "../LoadingSpinner";
import ErrorMessage from "../ErrorMessage";
import ProjectFields from "./ProjectFields";
import FileUpload from "./FileUpload";

function ManagementPage({ config }) {
  const [skills, setSkills] = useState([]);
  const [skillsError, setSkillsError] = useState("");
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingFields, setUploadingFields] = useState({});

  const isUploading = Object.values(uploadingFields).some(Boolean);

  const isBusy = saving || isUploading;
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = config.single
        ? await getAdminProfile()
        : await getRecords(config.endpoint);

      setRecords(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load records.");
    } finally {
      setLoading(false);
    }
  }, [config.endpoint, config.single]);

  useEffect(() => {
    let active = true;

    async function fetchRecords() {
      try {
        const data = config.single
          ? await getAdminProfile()
          : await getRecords(config.endpoint);

        if (active) {
          setRecords(data);
          setError("");
        }
      } catch (err) {
        console.error(err);

        if (active) {
          setError("Unable to load records.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchRecords();

    return () => {
      active = false;
    };
  }, [config.endpoint, config.single]);

  useEffect(() => {
    if (config.endpoint !== "/projects") return;

    let active = true;

    async function fetchSkills() {
      try {
        const data = await getRecords("/skills");

        if (active) {
          setSkills(data);
          setSkillsError("");
        }
      } catch (error) {
        console.error(error);

        if (active) setSkillsError("Unable to load project skills.");
      } finally {
        if (active) setSkillsLoading(false);
      }
    }

    fetchSkills();

    return () => {
      active = false;
    };
  }, [config.endpoint]);

  function showFeedback(message, type) {
    setFeedback(message);
    setFeedbackType(type);
  }

  function openForm(record = null) {
    const values = {};

    config.fields.forEach((field) => {
      let defaultValue = "";

      if (field.type === "checkbox") {
        defaultValue =
          field.name === "isPublished" || field.name === "isActive";
      }

      if (field.type === "number") {
        defaultValue = 0;
      }

      values[field.name] = record?.[field.name] ?? defaultValue;
    });

    // Preserve project relationships when editing.
    if (config.endpoint === "/projects") {
      values.skillIds = record?.skills?.map((skill) => skill.id) ?? [];

      values.images =
        record?.images?.map((image) => ({
          clientId: crypto.randomUUID(),
          imageUrl: image.imageUrl,
          caption: image.caption,
          displayOrder: image.displayOrder,
        })) ?? [];
    }

    setUploadingFields({});
    setForm(values);
    setEditingId(record?.id ?? null);
    setShowForm(true);
    setFeedback("");
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    const field = config.fields.find((field) => field.name === name);

    setForm((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : field?.type === "year"
            ? value
            : type === "number"
              ? Number(value)
              : value,
    }));
  }

  function handleUploadChange(fieldName, fileUrl) {
    setForm((previous) => ({
      ...previous,
      [fieldName]: fileUrl,
    }));
  }

  function handleUploadingChange(fieldName, uploading) {
    setUploadingFields((previous) => ({
      ...previous,
      [fieldName]: uploading,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isBusy) return;

    const missingUpload = config.fields.find(
      (field) =>
        field.type === "upload" &&
        field.required &&
        !String(form[field.name] ?? "").trim(),
    );

    if (missingUpload) {
      showFeedback(
        `Please provide a file for ${missingUpload.label}.`,
        "danger",
      );

      return;
    }

    if (config.endpoint === "/projects") {
      if (skillsLoading || skillsError) {
        showFeedback("Project technologies are not ready.", "danger");
        return;
      }

      const images = form.images ?? [];

      const emptyImageIndex = images.findIndex(
        (image) => !image.imageUrl?.trim(),
      );

      if (emptyImageIndex !== -1) {
        showFeedback(
          `Please upload an image for Gallery Image ${
            emptyImageIndex + 1
          } or remove the empty entry.`,
          "danger",
        );
        return;
      }
    }

    if (
      config.endpoint === "/educations" ||
      config.endpoint === "/experiences"
    ) {
      const startYear = Number(form.startYear);

      const endYear =
        form.endYear === "" || form.endYear == null
          ? null
          : Number(form.endYear);

      if (endYear !== null && endYear < startYear) {
        showFeedback("End year cannot be earlier than start year.", "danger");

        return;
      }
    }

    setSaving(true);
    setFeedback("");

    const data = formatFormData(form, config);

    if (config.endpoint === "/projects") {
      data.images = (form.images ?? []).map((image) => ({
        imageUrl: image.imageUrl,
        caption: image.caption?.trim() || null,
        displayOrder: Number(image.displayOrder ?? 0),
      }));
    }

    try {
      if (editingId !== null) {
        if (config.single) {
          await updateProfile(data);
        } else {
          await updateRecord(config.endpoint, editingId, data);
        }

        showFeedback(`${config.singular} updated successfully.`, "success");
      } else {
        await createRecord(config.endpoint, data);

        showFeedback(`${config.singular} added successfully.`, "success");
      }

      setShowForm(false);
      await loadRecords();
    } catch (err) {
      console.error(err);

      const response = err.response?.data;

      const validationErrors = response?.errors
        ? Object.values(response.errors).flat().join(" ")
        : "";

      showFeedback(
        validationErrors ||
          (typeof response === "string" ? response : "") ||
          response?.title ||
          "Unable to save record.",
        "danger",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (isBusy) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete this ${config.singular.toLowerCase()}?`,
    );

    if (!confirmed) return;

    setSaving(true);

    try {
      await deleteRecord(config.endpoint, id);

      showFeedback(`${config.singular} deleted successfully.`, "success");

      await loadRecords();
    } catch (err) {
      console.error(err);

      showFeedback("Unable to delete record.", "danger");
    } finally {
      setSaving(false);
    }
  }

  const filteredRecords = records.filter((record) =>
    config.columns.some((column) =>
      String(record[column.key] ?? "")
        .toLowerCase()
        .includes(search.toLowerCase()),
    ),
  );

  function renderField(field) {
    if (field.type === "upload") {
      return (
        <FileUpload
          label={field.label}
          category={field.category}
          value={form[field.name] ?? ""}
          onChange={(fileUrl) => handleUploadChange(field.name, fileUrl)}
          onUploadingChange={(uploading) =>
            handleUploadingChange(field.name, uploading)
          }
          maxSizeMB={field.maxSizeMB}
          fileType={field.fileType}
          previewShape={field.previewShape}
          description={field.description}
          disabled={isBusy}
        />
      );
    }

    const commonProps = {
      id: field.name,
      name: field.name,
      value: form[field.name] ?? "",
      onChange: handleChange,
      required: field.required,
      maxLength: field.maxLength,
      className: "form-control portfolio-input",
      disabled: saving,
    };

    if (field.type === "checkbox") {
      return (
        <div className="form-check">
          <input
            id={field.name}
            name={field.name}
            type="checkbox"
            className="form-check-input"
            checked={Boolean(form[field.name])}
            onChange={handleChange}
            disabled={isBusy}
          />

          <label className="form-check-label" htmlFor={field.name}>
            {field.label}
          </label>
        </div>
      );
    }

    if (field.type === "textarea") {
      return <textarea {...commonProps} rows={4} />;
    }

    if (field.type === "year") {
      return (
        <>
          <input
            {...commonProps}
            type="number"
            min={1900}
            max={2100}
            step={1}
            placeholder={field.required ? "e.g. 2022" : "Present"}
          />

          {!field.required && (
            <small className="text-muted-custom">Leave empty if ongoing.</small>
          )}
        </>
      );
    }

    return (
      <input
        {...commonProps}
        type={field.type || "text"}
        pattern={field.pattern}
        min={field.type === "number" ? 0 : undefined}
      />
    );
  }

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="fw-bold">{config.title}</h1>

          <p className="text-muted-custom mb-0">{records.length} record(s)</p>
        </div>

        {(!config.single || records.length === 0) && (
          <button
            className="btn btn-primary"
            onClick={() => openForm()}
            disabled={loading || isBusy || Boolean(error)}
          >
            <Plus size={18} className="me-2" />
            Add {config.singular}
          </button>
        )}
      </div>

      {feedback && (
        <div className={`alert alert-${feedbackType}`} role="alert">
          {feedback}
        </div>
      )}

      {showForm && (
        <div className="admin-panel mb-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="mb-0">
              {editingId !== null ? "Edit" : "Add"} {config.singular}
            </h4>

            <button
              className="btn btn-outline-secondary"
              onClick={() => setShowForm(false)}
              disabled={isBusy}
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              {config.fields.map((field) => (
                <div
                  key={field.name}
                  className={field.type === "textarea" ? "col-12" : "col-md-6"}
                >
                  {field.type !== "checkbox" && field.type !== "upload" && (
                    <label htmlFor={field.name} className="form-label">
                      {field.label}
                    </label>
                  )}

                  {renderField(field)}
                </div>
              ))}
            </div>

            {config.endpoint === "/projects" &&
              (skillsLoading ? (
                <LoadingSpinner message="Loading skills..." />
              ) : skillsError ? (
                <ErrorMessage message={skillsError} />
              ) : (
                <ProjectFields
                  form={form}
                  setForm={setForm}
                  skills={skills}
                  disabled={isBusy}
                  onUploadingChange={handleUploadingChange}
                />
              ))}

            <div className="d-flex gap-2 mt-4">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={
                  isBusy ||
                  (config.endpoint === "/projects" &&
                    (skillsLoading || Boolean(skillsError)))
                }
              >
                {isUploading
                  ? "Uploading..."
                  : saving
                    ? "Saving..."
                    : "Save Changes"}
              </button>

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowForm(false)}
                disabled={isBusy}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-panel">
        <input
          type="search"
          className="form-control portfolio-input mb-4"
          placeholder={`Search ${config.singular.toLowerCase()}...`}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        {loading ? (
          <LoadingSpinner message="Loading records..." />
        ) : error ? (
          <>
            <ErrorMessage message={error} />

            <button className="btn btn-outline-primary" onClick={loadRecords}>
              Retry
            </button>
          </>
        ) : (
          <div className="table-responsive">
            <table className="table admin-table align-middle">
              <thead>
                <tr>
                  {config.columns.map((column) => (
                    <th key={column.key}>{column.label}</th>
                  ))}

                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id}>
                    {config.columns.map((column) => (
                      <td key={column.key}>
                        {typeof record[column.key] === "boolean"
                          ? record[column.key]
                            ? "Yes"
                            : "No"
                          : (record[column.key] ?? "-")}
                      </td>
                    ))}

                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => openForm(record)}
                          disabled={isBusy}
                          aria-label="Edit record"
                        >
                          <Pencil size={16} />
                        </button>

                        {!config.single && (
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(record.id)}
                            disabled={isBusy}
                            aria-label="Delete record"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredRecords.length === 0 && (
                  <tr>
                    <td
                      colSpan={config.columns.length + 1}
                      className="text-center py-4"
                    >
                      No records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default ManagementPage;
