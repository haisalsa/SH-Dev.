
import { Plus, Trash2 } from "lucide-react";

export default function ProjectFields({
    form,
    setForm,
    skills,
    disabled
}) {
    const skillIds = form.skillIds ?? [];
    const images = form.images ?? [];

    function toggleSkill(id) {
        setForm(previous => {
            const selected = previous.skillIds ?? [];

            return {
                ...previous,
                skillIds: selected.includes(id)
                    ? selected.filter(skillId => skillId !== id)
                    : [...selected, id]
            };
        });
    }

    function addImage() {
        setForm(previous => ({
            ...previous,
            images: [
                ...(previous.images ?? []),
                {
                    imageUrl: "",
                    caption: "",
                    displayOrder: previous.images?.length ?? 0
                }
            ]
        }));
    }

    function updateImage(index, field, value) {
        setForm(previous => ({
            ...previous,
            images: previous.images.map((image, i) =>
                i === index
                    ? { ...image, [field]: value }
                    : image
            )
        }));
    }

    function removeImage(index) {
        setForm(previous => ({
            ...previous,
            images: previous.images.filter(
                (_, i) => i !== index
            )
        }));
    }

    return (
        <div className="col-12">

            <hr />

            <h5 className="mb-3">Project Technologies</h5>

            <div className="row g-3 mb-4">

                {skills.length === 0 && (
                    <p className="text-muted-custom">
                        No skills available. Add skills first.
                    </p>
                )}

                {skills.map(skill => (
                    <div
                        className="col-6 col-md-4"
                        key={skill.id}
                    >
                        <div className="form-check">

                            <input
                                type="checkbox"
                                className="form-check-input"
                                id={`skill-${skill.id}`}
                                checked={skillIds.includes(skill.id)}
                                onChange={() => toggleSkill(skill.id)}
                                disabled={disabled}
                            />

                            <label
                                className="form-check-label"
                                htmlFor={`skill-${skill.id}`}
                            >
                                {skill.name}
                                {!skill.isPublished && " (Draft)"}
                            </label>

                        </div>
                    </div>
                ))}

            </div>

            <hr />

            <div className="d-flex justify-content-between
                align-items-center flex-wrap gap-2 mb-3">

                <h5 className="mb-0">Project Gallery</h5>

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
                <p className="text-muted-custom">
                    No gallery images added.
                </p>
            )}

            {images.map((image, index) => (
                <div
                    className="custom-card p-3 mb-3"
                    key={index}
                >
                    <div className="d-flex justify-content-between
                        align-items-center mb-3">

                        <strong>Image {index + 1}</strong>

                        <button
                            type="button"
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => removeImage(index)}
                            disabled={disabled}
                            aria-label={`Remove image ${index + 1}`}
                        >
                            <Trash2 size={16} />
                        </button>

                    </div>

                    <label
                        htmlFor={`image-url-${index}`}
                        className="form-label"
                    >
                        Image URL
                    </label>

                    <input
                        id={`image-url-${index}`}
                        type="url"
                        className="form-control portfolio-input mb-3"
                        value={image.imageUrl}
                        onChange={e => updateImage(
                            index, "imageUrl", e.target.value
                        )}
                        disabled={disabled}
                        required
                    />

                    <label
                        htmlFor={`image-caption-${index}`}
                        className="form-label"
                    >
                        Caption
                    </label>

                    <input
                        id={`image-caption-${index}`}
                        type="text"
                        className="form-control portfolio-input mb-3"
                        value={image.caption ?? ""}
                        onChange={e => updateImage(
                            index, "caption", e.target.value
                        )}
                        maxLength={200}
                        disabled={disabled}
                    />

                    <label
                        htmlFor={`image-order-${index}`}
                        className="form-label"
                    >
                        Display Order
                    </label>

                    <input
                        id={`image-order-${index}`}
                        type="number"
                        className="form-control portfolio-input"
                        value={image.displayOrder}
                        min={0}
                        onChange={e => updateImage(
                            index,
                            "displayOrder",
                            Number(e.target.value)
                        )}
                        disabled={disabled}
                        required
                    />

                </div>
            ))}

        </div>
    );
}
