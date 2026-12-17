
import {
    Download,
    FileText,
    ExternalLink
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import { getActiveResume } from "../../services/portfolioService";
import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

function Resume() {

const {
    data: resume,
    loading,
    error
} = useApi(getActiveResume);

if (loading) {
    return <LoadingSpinner message="Loading resume..." />;
}

if (error === "No record found.") {
    return (
        <main className="container py-5">
            <PageHeader title="My Resume" />

            <p className="text-muted-custom">
                Resume is currently unavailable.
            </p>
        </main>
    );
}

if (error) {
    return <ErrorMessage message={error} />;
}

    return (
        <main className="container pb-5">
            <PageHeader
                title="My Resume"
                subtitle="Explore my qualifications, experience and technical skills."
            />

            <div className="resume-toolbar mb-4">
                <div className="d-flex align-items-center gap-3">
                    <FileText
                        size={36}
                        className="info-icon"
                    />

                    <div>
                        <h5 className="mb-1">
                            {resume.fileName}
                        </h5>

                        <p className="text-muted-custom small mb-0">
                            PDF Document
                        </p>
                    </div>
                </div>

                <div className="d-flex flex-wrap gap-2">
                    <a
                        href={resume.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-light"
                    >
                        <ExternalLink size={18} className="me-2" />
                        Open PDF
                    </a>

                    <a
                        href={resume.fileUrl}
                        download={resume.fileName}
                        className="btn btn-primary"
                    >
                        <Download size={18} className="me-2" />
                        Download
                    </a>
                </div>
            </div>

            <iframe
                src={resume.fileUrl}
                title="Resume Preview"
                className="resume-viewer"
            />

            <p className="text-muted-custom text-center small mt-3">
                Unable to view the document?
                Use the Open PDF or Download button above.
            </p>
        </main>
    );
}

export default Resume;
