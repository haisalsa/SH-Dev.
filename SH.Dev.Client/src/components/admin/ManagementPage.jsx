import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Search,
  FolderOpen,
  Check,
  Minus,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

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
import DeleteConfirmation from "./DeleteConfirmation";
import CategorySelect from "./CategorySelect";

const pageDescriptions = {
  "/profile": "Manage your personal information and portfolio introduction.",
  "/skills": "Manage your technical skills and technologies.",
  "/educations": "Manage your academic background and qualifications.",
  "/experiences": "Manage your professional journey and work experience.",
  "/projects": "Manage your projects, technologies and image galleries.",
  "/resumes": "Manage your resume documents and active resume.",
};

const toggleDescriptions = {
  isPublished: "Make this record visible on your public portfolio.",
  isFeatured: "Display this project in the Featured Projects section.",
  isActive: "Use this document as your current public resume.",
};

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

  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const isUploading = Object.values(uploadingFields).some(Boolean);
  const isBusy = saving || isUploading || isDeleting;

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

  function requestDelete(record) {
    if (isBusy) return;

    setDeleteTarget({
      id: record.id,
      name:
        record.title ||
        record.name ||
        record.institution ||
        record.company ||
        record.fileName ||
        record.fullName ||
        config.singular,
    });
  }

  async function handleDelete() {
    if (!deleteTarget || isBusy) return;

    setIsDeleting(true);
    setFeedback("");

    try {
      await deleteRecord(config.endpoint, deleteTarget.id);

      setDeleteTarget(null);

      showFeedback(`${config.singular} deleted successfully.`, "success");

      await loadRecords();
    } catch (err) {
      console.error(err);

      setDeleteTarget(null);

      showFeedback("Unable to delete record. Please try again.", "danger");
    } finally {
      setIsDeleting(false);
    }
  }

  const filteredRecords = records.filter((record) =>
    config.columns.some((column) =>
      String(record[column.key] ?? "")
        .toLowerCase()
        .includes(search.toLowerCase()),
    ),
  );

  function renderCell(record, column) {
    const value = record[column.key];

    if (typeof value === "boolean") {
      const statusLabels = {
        isPublished: ["Published", "Draft"],
        isFeatured: ["Featured", "Not Featured"],
        isActive: ["Active", "Inactive"],
      };

      const labels = statusLabels[column.key] ?? ["Yes", "No"];

      return (
        <span
          className={`management-status ${
            value ? "status-positive" : "status-neutral"
          }`}
        >
          {value ? <Check size={13} /> : <Minus size={13} />}

          {value ? labels[0] : labels[1]}
        </span>
      );
    }

    if (column.key === "endYear" && value == null) {
      return "Present";
    }

    return value ?? "—";
  }

  function renderField(field) {
    if (field.type === "category") {
      return (
        <CategorySelect
          value={form[field.name] ?? ""}
          categories={records.map((record) => record.category)}
          onChange={(category) =>
            setForm((previous) => ({
              ...previous,
              [field.name]: category,
            }))
          }
          required={field.required}
          maxLength={field.maxLength}
          disabled={isBusy}
        />
      );
    }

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
      placeholder: field.placeholder,
      className: "form-control portfolio-input management-input",
      disabled: saving,
    };

    if (field.type === "checkbox") {
      return (
        <label className="management-toggle-card" htmlFor={field.name}>
          <div className="management-toggle-information">
            <span className="management-toggle-title">{field.label}</span>

            {toggleDescriptions[field.name] && (
              <small className="management-toggle-description">
                {toggleDescriptions[field.name]}
              </small>
            )}
          </div>

          <div className="management-switch">
            <input
              id={field.name}
              name={field.name}
              type="checkbox"
              role="switch"
              checked={Boolean(form[field.name])}
              onChange={handleChange}
              disabled={isBusy}
            />

            <span className="management-switch-slider" aria-hidden="true" />
          </div>
        </label>
      );
    }

    if (field.type === "textarea") {
      return (
        <>
          <textarea {...commonProps} rows={5} />

          {field.maxLength && (
            <div className="management-character-count">
              {String(form[field.name] ?? "").length}
              {" / "}
              {field.maxLength} characters
            </div>
          )}
        </>
      );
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
            <small className="management-field-hint">
              Leave empty if ongoing.
            </small>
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
      <div className="management-page-header">
        <div className="management-heading">
          <span className="management-eyebrow">✧ PORTFOLIO MANAGEMENT</span>

          <h1>{config.title}</h1>

          <p>
            {pageDescriptions[config.endpoint] ||
              `Manage your ${config.singular.toLowerCase()} records.`}
          </p>

          <span className="management-record-count">
            {records.length} {records.length === 1 ? "record" : "records"}
          </span>
        </div>

        {(!config.single || records.length === 0) && (
          <button
            type="button"
            className="management-add-button"
            onClick={() => openForm()}
            disabled={loading || isBusy || Boolean(error)}
          >
            <Plus size={18} />
            Add {config.singular}
          </button>
        )}
      </div>

      {feedback && (
        <div
          className={`management-feedback ${
            feedbackType === "success" ? "feedback-success" : "feedback-error"
          }`}
          role={feedbackType === "success" ? "status" : "alert"}
        >
          <div className="management-feedback-icon">
            {feedbackType === "success" ? (
              <CheckCircle2 size={24} />
            ) : (
              <AlertCircle size={24} />
            )}
          </div>

          <div className="management-feedback-content">
            <strong>
              {feedbackType === "success"
                ? "All done! ✧"
                : "Something went wrong"}
            </strong>

            <p>{feedback}</p>
          </div>

          <button
            type="button"
            className="management-feedback-close"
            onClick={() => setFeedback("")}
            aria-label="Dismiss message"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {showForm && (
        <div className="admin-panel management-form-panel mb-4">
          <div className="management-form-header">
            <div className="management-form-heading">
              <span className="management-eyebrow">
                ✧ {editingId !== null ? "UPDATE RECORD" : "NEW RECORD"}
              </span>

              <h2>
                {editingId !== null ? "Edit" : "Add"} {config.singular}
              </h2>

              <p>
                {editingId !== null
                  ? `Update your ${config.singular.toLowerCase()} information.`
                  : `Fill in the details to add a new ${config.singular.toLowerCase()}.`}
              </p>
            </div>

            <button
              type="button"
              className="management-form-close"
              onClick={() => setShowForm(false)}
              disabled={isBusy}
              aria-label="Close form"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <p className="management-required-note">
              Fields marked with <span>*</span> are required.
            </p>

            <div className="management-form-grid">
              {config.fields.map((field) => (
                <div
                  key={field.name}
                  className={`management-form-field ${
                    field.type === "textarea" ||
                    field.type === "upload" ||
                    field.type === "checkbox"
                      ? "field-full-width"
                      : ""
                  }`}
                >
                  {field.type !== "checkbox" && field.type !== "upload" && (
                    <label
                      htmlFor={field.name}
                      className="management-field-label"
                    >
                      {field.label}

                      {field.required && (
                        <span className="management-required">*</span>
                      )}
                    </label>
                  )}

                  {field.type === "upload" && field.required && (
                    <small className="management-required-note">
                      Required attachment <span>*</span>
                    </small>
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

            <div className="management-form-actions">
              <button
                type="button"
                className="management-cancel-button"
                onClick={() => setShowForm(false)}
                disabled={isBusy}
              >
                <X size={17} />
                Cancel
              </button>

              <button
                type="submit"
                className="management-save-button"
                disabled={
                  isBusy ||
                  (config.endpoint === "/projects" &&
                    (skillsLoading || Boolean(skillsError)))
                }
              >
                {isUploading || saving ? (
                  <span className="management-saving-cat" aria-hidden="true">
                    🐱
                  </span>
                ) : (
                  <Save size={18} />
                )}

                {isUploading
                  ? "Uploading..."
                  : saving
                    ? "Saving..."
                    : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-panel management-list-panel">
        <div className="management-list-toolbar">
          <div className="management-list-heading">
            <h2>All Records</h2>
            <p>
              Showing {filteredRecords.length} of {records.length} records
            </p>
          </div>

          <div className="management-search">
            <Search size={18} className="management-search-icon" />

            <input
              type="search"
              className="form-control portfolio-input"
              placeholder={`Search ${config.singular.toLowerCase()}...`}
              aria-label={`Search ${config.singular.toLowerCase()} records`}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                type="button"
                className="management-search-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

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
          <div className="table-responsive management-table-wrapper">
            <table className="table admin-table management-table align-middle">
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
                      <td key={column.key}>{renderCell(record, column)}</td>
                    ))}

                    <td>
                      <div className="management-table-actions">
                        <button
                          className="management-action-button action-edit"
                          onClick={() => openForm(record)}
                          disabled={isBusy}
                          aria-label="Edit record"
                        >
                          <Pencil size={16} />
                        </button>

                        {!config.single && (
                          <button
                            className="management-action-button action-delete"
                            onClick={() => requestDelete(record)}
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
                    <td colSpan={config.columns.length + 1}>
                      <div className="management-empty-state">
                        <div className="management-empty-icon">
                          <FolderOpen size={38} />
                          <span aria-hidden="true">✧</span>
                        </div>

                        <h3>
                          {search ? "No matching records" : "Nothing here yet"}
                        </h3>

                        <p>
                          {search
                            ? "Try searching with a different keyword."
                            : `Add your first ${config.singular.toLowerCase()} to get started.`}
                        </p>

                        {search && (
                          <button
                            type="button"
                            className="management-add-button"
                            onClick={() => setSearch("")}
                          >
                            Clear Search
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {deleteTarget && (
        <DeleteConfirmation
          recordName={deleteTarget.name}
          singular={config.singular}
          onConfirm={handleDelete}
          onCancel={() => {
            if (!isDeleting) {
              setDeleteTarget(null);
            }
          }}
          isDeleting={isDeleting}
        />
      )}
    </>
  );
}

export default ManagementPage;
