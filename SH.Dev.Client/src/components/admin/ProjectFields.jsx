import { Plus, Trash2 } from "lucide-react";
import FileUpload from "./FileUpload";

export default function ProjectFields({
  form,
  setForm,
  skills,
  disabled,
  onUploadingChange,
}) {
  const skillIds = form.skillIds ?? [];
  const images = form.images ?? [];

  function toggleSkill(id) {
    setForm((previous) => {
      const selected = previous.skillIds ?? [];

      return {
        ...previous,
        skillIds: selected.includes(id)
          ? selected.filter((skillId) => skillId !== id)
          : [...selected, id],
      };
    });
  }

  function addImage() {
    const clientId = crypto.randomUUID();

    setForm((previous) => ({
      ...previous,
      images: [
        ...(previous.images ?? []),
        {
          clientId,
          imageUrl: "",
          caption: "",
          displayOrder: previous.images?.length ?? 0,
        },
      ],
    }));
  }

  function updateImage(clientId, field, value) {
    setForm((previous) => ({
      ...previous,
      images: previous.images.map((image) =>
        image.clientId === clientId ? { ...image, [field]: value } : image,
      ),
    }));
  }

  function removeImage(clientId) {
    setForm((previous) => ({
      ...previous,
      images: previous.images.filter((image) => image.clientId !== clientId),
    }));
  }

  return (
    <div className="col-12">
      <hr />

      {/* Project Technologies */}

      <h5 className="mb-3">Project Technologies</h5>

      <div className="row g-3 mb-4">
        {skills.length === 0 && (
          <p className="text-muted-custom">
            No skills available. Add skills first.
          </p>
        )}

        {skills.map((skill) => (
          <div className="col-6 col-md-4" key={skill.id}>
            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id={`skill-${skill.id}`}
                checked={skillIds.includes(skill.id)}
                onChange={() => toggleSkill(skill.id)}
                disabled={disabled}
              />

              <label className="form-check-label" htmlFor={`skill-${skill.id}`}>
                {skill.name}
                {!skill.isPublished && " (Draft)"}
              </label>
            </div>
          </div>
        ))}
      </div>

      <hr />

      {/* Project Gallery */}

      <div className="gallery-management-heading">
        <div>
          <h5 className="mb-1">Project Gallery ✧</h5>

          <p className="text-muted-custom mb-0">
            Upload screenshots or images showcasing your project.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-outline-primary btn-sm"
          onClick={addImage}
          disabled={disabled}
        >
          <Plus size={16} /> Add Image
        </button>
      </div>

      {images.length === 0 && (
        <div className="gallery-management-empty">
          <span aria-hidden="true">✧</span>

          <p>No gallery images added.</p>

          <small>Add an image to showcase your project.</small>
        </div>
      )}

      <div className="gallery-management-grid">
        {images.map((image, index) => (
          <div className="gallery-management-card" key={image.clientId}>
            <div className="gallery-management-card-header">
              <strong>Image {index + 1}</strong>

              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={() => removeImage(image.clientId)}
                disabled={disabled}
                aria-label={`Remove image ${index + 1}`}
              >
                <Trash2 size={16} />
              </button>
            </div>

            {/* Image Upload */}

            <FileUpload
              label="Gallery Image"
              category="gallery"
              value={image.imageUrl ?? ""}
              onChange={(fileUrl) =>
                updateImage(image.clientId, "imageUrl", fileUrl)
              }
              onUploadingChange={(uploading) =>
                onUploadingChange?.(`gallery-${image.clientId}`, uploading)
              }
              maxSizeMB={5}
              previewShape="rectangle"
              disabled={disabled}
            />

            {/* Caption */}

            <label
              htmlFor={`image-caption-${image.clientId}`}
              className="form-label mt-3"
            >
              Caption
            </label>

            <input
              id={`image-caption-${image.clientId}`}
              type="text"
              className="form-control portfolio-input mb-3"
              value={image.caption ?? ""}
              onChange={(e) =>
                updateImage(image.clientId, "caption", e.target.value)
              }
              placeholder="e.g. System homepage"
              maxLength={200}
              disabled={disabled}
            />

            {/* Display Order */}

            <label
              htmlFor={`image-order-${image.clientId}`}
              className="form-label"
            >
              Display Order
            </label>

            <input
              id={`image-order-${image.clientId}`}
              type="number"
              className="form-control portfolio-input"
              value={image.displayOrder}
              min={0}
              step={1}
              onChange={(e) =>
                updateImage(
                  image.clientId,
                  "displayOrder",
                  Number(e.target.value),
                )
              }
              disabled={disabled}
              required
            />
          </div>
        ))}
      </div>
    </div>
  );
}
