
import { useState } from "react";
import {
    Mail,
    MapPin,
    Send,
    ExternalLink,
    Code2
} from "lucide-react";

import PageHeader from "../../components/PageHeader";
import {
    getProfile,
    sendContactMessage
} from "../../services/portfolioService";

import useApi from "../../hooks/useApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

const initialForm = {
    senderName: "",
    senderEmail: "",
    subject: "",
    message: ""
};

function Contact() {
    
const [form, setForm] = useState(initialForm);
const [feedback, setFeedback] = useState("");
const [feedbackType, setFeedbackType] = useState("");
const [submitting, setSubmitting] = useState(false);

const {
    data: profile,
    loading,
    error
} = useApi(getProfile);

function handleChange(event) {
    const { name, value } = event.target;

    setForm(previous => ({
        ...previous,
        [name]: value
    }));

    setFeedback("");
}

async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setFeedback("");

    try {
        await sendContactMessage(form);

        setFeedback("Your message has been sent successfully!");
        setFeedbackType("success");
        setForm({ ...initialForm });
    } catch (error) {
    console.error(error);

    if (error.response?.status === 429) {
        setFeedback(
            "Too many messages submitted. Please try again later."
        );
    } else {
        setFeedback(
            "Unable to send your message. Please try again."
        );
    }

    setFeedbackType("danger");
    } finally {
        setSubmitting(false);
    }
}

if (loading) {
    return <LoadingSpinner message="Loading contact information..." />;
}

if (error) {
    return <ErrorMessage message={error} />;
}

    return (
        <main className="container pb-5">
            <PageHeader
                title="Contact Me"
                subtitle="Have a question or an opportunity? Let's get in touch."
            />

            <div className="row g-4">

                {/* Contact Information */}
                <div className="col-lg-5">
                    <div className="contact-panel">
                        <h3 className="fw-bold mb-3">
                            Let's Connect
                        </h3>

                        <p className="text-muted-custom mb-4">
                            I am open to career opportunities,
                            collaborations and professional connections.
                        </p>

                        {profile.email && (
                            <div className="contact-info-item">
                                <Mail className="info-icon" />

                                <div>
                                    <h6>Email</h6>
                                    <a href={`mailto:${profile.email}`}>
                                        {profile.email}
                                    </a>
                                </div>
                            </div>
                        )}

                        <div className="contact-info-item">
                            <MapPin className="info-icon" />

                            <div>
                                <h6>Location</h6>
                                <p className="text-muted-custom mb-0">
                                    {profile.location}
                                </p>
                            </div>
                        </div>

                        {profile.githubUrl && (
                            <div className="contact-info-item">
                                <Code2 className="info-icon" />

                                <div>
                                    <h6>GitHub</h6>
                                    <a
                                        href={profile.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View Profile
                                        <ExternalLink
                                            size={14}
                                            className="ms-2"
                                        />
                                    </a>
                                </div>
                            </div>
                        )}

                        {profile.linkedinUrl && (
                            <div className="contact-info-item">
                                <ExternalLink className="info-icon" />

                                <div>
                                    <h6>LinkedIn</h6>
                                    <a
                                        href={profile.linkedinUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View Profile
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Contact Form */}
                <div className="col-lg-7">
                    <div className="contact-panel">
                        <h3 className="fw-bold mb-4">
                            Send a Message
                        </h3>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label
                                    htmlFor="senderName"
                                    className="form-label"
                                >
                                    Full Name
                                </label>

                                <input
                                    id="senderName"
                                    name="senderName"
                                    type="text"
                                    className="form-control portfolio-input"
                                    placeholder="Your full name"
                                    value={form.senderName}
                                    onChange={handleChange}
                                    maxLength={100}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label
                                    htmlFor="senderEmail"
                                    className="form-label"
                                >
                                    Email Address
                                </label>

                                <input
                                    id="senderEmail"
                                    name="senderEmail"
                                    type="email"
                                    className="form-control portfolio-input"
                                    placeholder="you@example.com"
                                    value={form.senderEmail}
                                    onChange={handleChange}
                                    maxLength={254}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label
                                    htmlFor="subject"
                                    className="form-label"
                                >
                                    Subject
                                </label>

                                <input
                                    id="subject"
                                    name="subject"
                                    type="text"
                                    className="form-control portfolio-input"
                                    placeholder="What is your message about?"
                                    value={form.subject}
                                    onChange={handleChange}
                                    maxLength={200}
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label
                                    htmlFor="message"
                                    className="form-label"
                                >
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    className="form-control portfolio-input"
                                    placeholder="Write your message here..."
                                    rows={6}
                                    value={form.message}
                                    onChange={handleChange}
                                    maxLength={3000}
                                    required
                                />

                                <p className="text-muted-custom small text-end mt-1">
                                    {form.message.length}/3000
                                </p>
                            </div>

                            {feedback && (
    <div
        className={`alert alert-${feedbackType}`}
        role="alert"
    >
        {feedback}
    </div>
)}
                            
<button
    type="submit"
    className="btn btn-primary"
    disabled={submitting}
>
    {submitting ? (
        <>
            <span className="spinner-border spinner-border-sm me-2" />
            Sending...
        </>
    ) : (
        <>
            <Send size={18} className="me-2" />
            Send Message
        </>
    )}
</button>

                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default Contact;
