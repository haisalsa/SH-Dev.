import { useState } from "react";

import {
    Mail,
    MapPin,
    Send,
    ExternalLink
} from "lucide-react";

import {
    GitHubIcon,
    LinkedInIcon
} from "../../components/BrandIcons";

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

        const cleanedForm = {
            senderName: form.senderName.trim(),
            senderEmail: form.senderEmail.trim(),
            subject: form.subject.trim(),
            message: form.message.trim()
        };

        if (Object.values(cleanedForm).some(value => !value)) {
            setFeedback("Please complete all fields.");
            setFeedbackType("danger");
            return;
        }

        setSubmitting(true);
        setFeedback("");

        try {

            await sendContactMessage(cleanedForm);

            setFeedback(
                "Your message has been sent successfully! Thank you ♡"
            );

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
        return (
            <LoadingSpinner
                message="Loading contact information..."
            />
        );
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <main className="public-page contact-page-new">

            <PageHeader
                title="Let's Connect"
                subtitle="Something wonderful starts with a little hello."
            />

            <div className="contact-page-layout">

                {/* CONTACT INFORMATION */}

                <aside className="contact-info-panel-new">

                    <div className="contact-panel-decoration"
                         aria-hidden="true">

                        <span>✧</span>

                        <div className="contact-panel-envelope">
                            <Mail size={42} />
                            <span>♡</span>
                        </div>

                        <span>✦</span>

                    </div>

                    <h2>Say hello!</h2>

                    <p className="contact-panel-description">
                        I'm open to career opportunities,
                        collaborations and professional connections.
                        I'd love to hear from you!
                    </p>

                    <div className="contact-info-list">

                        {/* Email */}

                        {profile?.email && (
                            <div className="contact-info-row">

                                <div className="contact-info-icon-new">
                                    <Mail size={22} />
                                </div>

                                <div className="contact-info-text">

                                    <h3>Email</h3>

                                    <a href={`mailto:${profile.email}`}>
                                        {profile.email}
                                    </a>

                                </div>

                            </div>
                        )}

                        {/* Location */}

                        {profile?.location && (
                            <div className="contact-info-row">

                                <div className="contact-info-icon-new">
                                    <MapPin size={22} />
                                </div>

                                <div className="contact-info-text">

                                    <h3>Location</h3>

                                    <p>{profile.location}</p>

                                </div>

                            </div>
                        )}

                        {/* GitHub */}

                        {profile?.githubUrl && (
                            <div className="contact-info-row">

                                <div className="contact-info-icon-new">
                                    <GitHubIcon size={22} />
                                </div>

                                <div className="contact-info-text">

                                    <h3>GitHub</h3>

                                    <a
                                        href={profile.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View Profile
                                        <ExternalLink size={14} />
                                    </a>

                                </div>

                            </div>
                        )}

                        {/* LinkedIn */}

                        {profile?.linkedinUrl && (
                            <div className="contact-info-row">

                                <div className="contact-info-icon-new">
                                    <LinkedInIcon size={22} />
                                </div>

                                <div className="contact-info-text">

                                    <h3>LinkedIn</h3>

                                    <a
                                        href={profile.linkedinUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Let's Connect
                                        <ExternalLink size={14} />
                                    </a>

                                </div>

                            </div>
                        )}

                    </div>

                    <p className="contact-panel-signature">
                        A little hello goes a long way ♡
                    </p>

                </aside>

                {/* CONTACT FORM */}

                <section className="contact-form-panel-new">

                    <div className="contact-form-heading">

                        <h2>Send a little message.</h2>

                        <span aria-hidden="true">✧</span>

                    </div>

                    <p className="contact-form-description">
                        Have something in mind? Leave me a message below.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="contact-form-new"
                        aria-busy={submitting}
                    >

                        {/* Full Name */}

                        <div className="contact-form-field">

                            <label htmlFor="senderName">
                                Full Name
                            </label>

                            <input
                                id="senderName"
                                name="senderName"
                                type="text"
                                placeholder="Your full name"
                                value={form.senderName}
                                onChange={handleChange}
                                maxLength={100}
                                autoComplete="name"
                                disabled={submitting}
                                required
                            />

                        </div>

                        {/* Email */}

                        <div className="contact-form-field">

                            <label htmlFor="senderEmail">
                                Email Address
                            </label>

                            <input
                                id="senderEmail"
                                name="senderEmail"
                                type="email"
                                placeholder="you@example.com"
                                value={form.senderEmail}
                                onChange={handleChange}
                                maxLength={254}
                                autoComplete="email"
                                disabled={submitting}
                                required
                            />

                        </div>

                        {/* Subject */}

                        <div className="contact-form-field">

                            <label htmlFor="subject">
                                Subject
                            </label>

                            <input
                                id="subject"
                                name="subject"
                                type="text"
                                placeholder="What's on your mind?"
                                value={form.subject}
                                onChange={handleChange}
                                maxLength={200}
                                disabled={submitting}
                                required
                            />

                        </div>

                        {/* Message */}

                        <div className="contact-form-field">

                            <label htmlFor="message">
                                Message
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                placeholder="Write something here..."
                                rows={6}
                                value={form.message}
                                onChange={handleChange}
                                maxLength={3000}
                                disabled={submitting}
                                required
                            />

                            <p className="contact-character-count">
                                {form.message.length}/3000
                            </p>

                        </div>

                        {/* Feedback */}

                        {feedback && (
                            <div
                                className={`contact-feedback ${feedbackType}`}
                                role={
                                    feedbackType === "danger"
                                        ? "alert"
                                        : "status"
                                }
                            >
                                <span aria-hidden="true">
                                    {feedbackType === "success"
                                        ? "♡"
                                        : "!"}
                                </span>

                                {feedback}

                            </div>
                        )}

                        {/* Submit Button */}

                        <button
                            type="submit"
                            className="hero-btn hero-btn-primary contact-submit-btn"
                            disabled={submitting}
                        >

                            {submitting ? (
                                <>
                                    <span
                                        className="contact-sending-cat"
                                        aria-hidden="true"
                                    >
                                        🐱
                                    </span>

                                    Sending...
                                </>
                            ) : (
                                <>
                                    <Send size={18} />
                                    Send Message
                                </>
                            )}

                        </button>

                    </form>

                </section>

            </div>

            <p className="contact-page-signature">
                Sending a little happiness your way ♡
            </p>

        </main>
    );
}

export default Contact;