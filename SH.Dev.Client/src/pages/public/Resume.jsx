import { useState } from "react";
import { Link } from "react-router-dom";

import {
    Download,
    FileText,
    ExternalLink,
    FileQuestion,
    Mail,
    AlertCircle
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import { getActiveResume } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

function Resume() {

    const [downloading, setDownloading] = useState(false);
    const [downloadError, setDownloadError] = useState("");

    const {
        data: resume,
        loading,
        error
    } = useApi(getActiveResume);

    if (loading) {
        return <LoadingSpinner message="Loading resume..." />;
    }

    if (error && error !== "No record found.") {
        return <ErrorMessage message={error} />;
    }

    /* Resume Unavailable */

    if (error || !resume || !resume.fileUrl) {
        return (
            <main className="public-page resume-page-new">

                <PageHeader
                    title="My Resume"
                    subtitle="A little piece of my professional journey."
                />

                <div className="resume-unavailable">

                    <FileQuestion size={60} />

                    <h2>Resume unavailable</h2>

                    <p>
                        My resume is currently unavailable.
                        Feel free to contact me directly.
                    </p>

                    <Link
                        to="/contact"
                        className="hero-btn hero-btn-primary"
                    >
                        <Mail size={18} />
                        Contact Me
                    </Link>

                </div>

            </main>
        );
    }

    const fileName =
        resume.fileName || "Resume.pdf";

    const fileUrl = resume.fileUrl;

    /* Download PDF */

    const handleDownload = async () => {

        setDownloading(true);
        setDownloadError("");

        let downloadUrl;

        try {

            const response = await fetch(fileUrl);

            if (!response.ok) {
                throw new Error("Unable to retrieve resume.");
            }

            const blob = await response.blob();

            if (
                blob.type !== "application/pdf" &&
                blob.type !== "application/octet-stream"
            ) {
                throw new Error("The file is not a PDF.");
            }

            downloadUrl = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = downloadUrl;
            link.download = fileName;

            document.body.appendChild(link);

            link.click();
            link.remove();

        } catch (error) {

            console.error("Resume download failed:", error);

            setDownloadError(
                "Unable to download the resume. Please try opening the PDF instead."
            );

        } finally {

            if (downloadUrl) {
                setTimeout(() => {
                    URL.revokeObjectURL(downloadUrl);
                }, 1000);
            }

            setDownloading(false);
        }
    };

    return (
        <main className="public-page resume-page-new">

            <PageHeader
                title="My Resume"
                subtitle="My journey, experience and skills — all in one little document."
            />

            {/* Resume Toolbar */}

            <div className="resume-toolbar-new">

                <div className="resume-file-information">

                    <div className="resume-file-icon">
                        <FileText size={30} />
                    </div>

                    <div className="resume-file-details">

                        <h3>{fileName}</h3>

                        <p>PDF Document</p>

                    </div>

                </div>

                <div className="resume-actions-new">

                    <a
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hero-btn hero-btn-secondary"
                    >
                        <ExternalLink size={18} />
                        Open PDF
                    </a>

                    <button
                        type="button"
                        onClick={handleDownload}
                        disabled={downloading}
                        className="hero-btn hero-btn-primary"
                    >
                        <Download size={18} />

                        {downloading
                            ? "Downloading..."
                            : "Download Resume"}
                    </button>

                </div>

                <span
                    className="resume-toolbar-sparkle"
                    aria-hidden="true"
                >
                    ✧
                </span>

            </div>

            {/* Download Error */}

            {downloadError && (
                <div
                    className="resume-download-error"
                    role="alert"
                >
                    <AlertCircle size={20} />
                    <span>{downloadError}</span>
                </div>
            )}

            {/* PDF Preview */}

            <section className="resume-preview-new">

                <div className="resume-preview-header">

                    <div>
                        <FileText size={18} />
                        Document Preview
                    </div>

                    <span>PDF</span>

                </div>

                <iframe
                    src={fileUrl}
                    title="Resume PDF Preview"
                    className="resume-viewer-new"
                />

            </section>

            {/* Preview Help */}

            <div className="resume-preview-help">

                <AlertCircle size={16} />

                <p>
                    Unable to view the document?
                    Some browsers do not support embedded PDFs.
                    Try opening or downloading the PDF instead.
                </p>

            </div>

            <p className="resume-signature">
                A little piece of my professional journey ♡
            </p>

        </main>
    );
}

export default Resume;