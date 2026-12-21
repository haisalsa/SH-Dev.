import { useRef, useState } from "react";
import {
    Upload,
    Trash2,
    ImagePlus,
    FileText,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";

import { uploadFile } from "../../services/uploadService";
import { getFileUrl } from "../../utils/fileUrl";

function FileUpload({
    label = "Upload Image",
    category,
    value,
    onChange,
    maxSizeMB = 5,
    fileType = "image",
    description,
    previewShape = "rectangle",
    disabled = false,
    onUploadingChange,
}) {
    const inputRef = useRef(null);

    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [failedPreview, setFailedPreview] = useState("");

    const isPdf = fileType === "pdf";

    const allowedExtensions = isPdf
        ? ["pdf"]
        : ["jpg", "jpeg", "png", "webp"];

    const accept = isPdf
        ? ".pdf"
        : ".jpg,.jpeg,.png,.webp";

    const previewUrl = getFileUrl(value);

    async function handleFileChange(event) {
        const file = event.target.files?.[0];

        event.target.value = "";

        if (!file || isUploading || disabled) {
    return;
}

        setError("");
        setSuccess("");

        const extension = file.name
            .split(".")
            .pop()
            .toLowerCase();

        if (!allowedExtensions.includes(extension)) {
            setError("This file format is not supported.");
            return;
        }

        if (file.size > maxSizeMB * 1024 * 1024) {
            setError(
                `File size cannot exceed ${maxSizeMB} MB.`
            );
            return;
        }

        try {
            setIsUploading(true);
onUploadingChange?.(true);

            const result = await uploadFile(
                category,
                file
            );

            if (!result.fileUrl) {
                throw new Error("Missing file URL.");
            }

            setFailedPreview("");
            onChange(result.fileUrl);

            setSuccess(
                "File uploaded! Save your changes to apply it."
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to upload the file. Please try again."
            );
        } finally {
            setIsUploading(false);
            onUploadingChange?.(false);
        }
    }

    function handleRemove() {
        onChange("");
        setError("");
        setSuccess("");
        setFailedPreview("");
    }

    return (
        <div className="file-upload-component">

            <div className="file-upload-heading">
                <label>{label}</label>
                <span aria-hidden="true">✧</span>
            </div>

            <div className="file-upload-area">

                <div
                    className={
                        `file-upload-preview ${previewShape}`
                    }
                >
                    {value && isPdf ? (
                        <FileText size={48} />
                    ) : value &&
                        failedPreview !== previewUrl ? (
                        <img
                            src={previewUrl}
                            alt={label}
                            onError={() =>
                                setFailedPreview(previewUrl)
                            }
                        />
                    ) : (
                        <ImagePlus size={42} />
                    )}
                </div>

                <p className="file-upload-status">
                    {value
                        ? "File selected"
                        : "No file selected"}
                </p>

                <input
                    ref={inputRef}
                    type="file"
                    accept={accept}
                    onChange={handleFileChange}
                    disabled={isUploading || disabled}
                    hidden
                />

                <div className="file-upload-actions">

                    <button
                        type="button"
                        className="file-upload-button"
                        disabled={isUploading || disabled}
                        onClick={() =>
                            inputRef.current?.click()
                        }
                    >
                        {isUploading ? (
                            <>
                                <span
                                    className="upload-cat"
                                    aria-hidden="true"
                                >
                                    ฅ^•ﻌ•^ฅ
                                </span>
                                Uploading...
                            </>
                        ) : (
                            <>
                                <Upload size={17} />
                                {isPdf
                                    ? "Choose PDF"
                                    : "Choose Image"}
                            </>
                        )}
                    </button>

                    {value && (
                        <button
                            type="button"
                            className="file-remove-button"
                            onClick={handleRemove}
                            disabled={isUploading || disabled}
                        >
                            <Trash2 size={17} />
                            Remove
                        </button>
                    )}

                </div>

                <p className="file-upload-hint">
                    {isPdf
                        ? "PDF"
                        : "JPG, PNG or WEBP"}
                    {" · Maximum "}
                    {maxSizeMB} MB
                </p>

                {value && isPdf && (
                    <a
                        href={previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="file-upload-view"
                    >
                        View uploaded PDF
                    </a>
                )}

                {error && (
                    <div
                        className="file-upload-error"
                        role="alert"
                    >
                        <AlertCircle size={17} />
                        <span>{error}</span>
                    </div>
                )}

                {success && (
                    <div
                        className="file-upload-success"
                        role="status"
                    >
                        <CheckCircle2 size={17} />
                        <span>{success}</span>
                    </div>
                )}

            </div>

            {description && (
                <p className="file-upload-description">
                    ✧ {description}
                </p>
            )}

        </div>
    );
}

export default FileUpload;