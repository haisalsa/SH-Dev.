
import { useState, useEffect } from "react";

import {
    Mail,
    MailOpen,
    Trash2,
    Eye,
    X
} from "lucide-react";

import {
    getMessages,
    updateMessageStatus,
    deleteMessage
} from "../../services/adminService";

import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

function ManageMessages() {
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [feedback, setFeedback] = useState("");
    const [feedbackType, setFeedbackType] = useState("");

    useEffect(() => {
        let active = true;

        async function loadMessages() {
            try {
                const data = await getMessages();

                if (active) {
                    setMessages(data);
                }
            } catch (err) {
                console.error(err);

                if (active) {
                    setError("Unable to load messages.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadMessages();

        return () => {
            active = false;
        };
    }, []);

    function showFeedback(message, type) {
        setFeedback(message);
        setFeedbackType(type);
    }

    async function changeStatus(id, isRead) {
        if (saving) return;

        setSaving(true);

        try {
            await updateMessageStatus(id, isRead);

            setMessages(previous =>
                previous.map(message =>
                    message.id === id
                        ? { ...message, isRead }
                        : message
                )
            );

            setSelectedMessage(previous =>
                previous?.id === id
                    ? { ...previous, isRead }
                    : previous
            );

            showFeedback(
                isRead
                    ? "Message marked as read."
                    : "Message marked as unread.",
                "success"
            );
        } catch (err) {
            console.error(err);

            showFeedback(
                "Unable to update message status.",
                "danger"
            );
        } finally {
            setSaving(false);
        }
    }

    async function viewMessage(message) {
        setSelectedMessage(message);

        if (!message.isRead) {
            await changeStatus(message.id, true);
        }
    }

    async function handleDelete(id) {
        if (saving) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this message?"
        );

        if (!confirmed) return;

        setSaving(true);

        try {
            await deleteMessage(id);

            setMessages(previous =>
                previous.filter(message => message.id !== id)
            );

            setSelectedMessage(previous =>
                previous?.id === id ? null : previous
            );

            showFeedback(
                "Message deleted successfully.",
                "success"
            );
        } catch (err) {
            console.error(err);

            showFeedback(
                "Unable to delete message.",
                "danger"
            );
        } finally {
            setSaving(false);
        }
    }

    function formatMessageDate(date) {
        return new Date(date).toLocaleString("en-MY", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    }

    const unreadCount = messages.filter(
        message => !message.isRead
    ).length;

    const filteredMessages = messages.filter(message => {
        const keyword = search.toLowerCase();

        const matchesSearch = [
            message.senderName,
            message.senderEmail,
            message.subject,
            message.message
        ].some(value =>
            String(value ?? "")
                .toLowerCase()
                .includes(keyword)
        );

        const matchesFilter =
            filter === "All" ||
            (filter === "Unread" && !message.isRead) ||
            (filter === "Read" && message.isRead);

        return matchesSearch && matchesFilter;
    });

    if (loading) {
        return <LoadingSpinner message="Loading messages..." />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <>
            <div className="mb-4">
                <h1 className="fw-bold">Messages</h1>

                <p className="text-muted-custom">
                    {messages.length} total message(s) ·{" "}
                    {unreadCount} unread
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

            {selectedMessage && (
                <div className="admin-panel mb-4">
                    <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                        <h4>{selectedMessage.subject}</h4>

                        <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => setSelectedMessage(null)}
                            aria-label="Close message"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    <p className="mb-1">
                        <strong>From:</strong>{" "}
                        {selectedMessage.senderName}
                    </p>

                    <p className="mb-1">
                        <strong>Email:</strong>{" "}
                        {selectedMessage.senderEmail}
                    </p>

                    <p className="text-muted-custom">
                        {formatMessageDate(
                            selectedMessage.createdAt
                        )}
                    </p>

                    <hr />

                    <p className="message-content">
                        {selectedMessage.message}
                    </p>

                    <div className="d-flex flex-wrap gap-2 mt-4">
                        <button
                            className="btn btn-outline-primary"
                            disabled={saving}
                            onClick={() =>
                                changeStatus(
                                    selectedMessage.id,
                                    !selectedMessage.isRead
                                )
                            }
                        >
                            Mark as{" "}
                            {selectedMessage.isRead
                                ? "Unread"
                                : "Read"}
                        </button>

                        <button
                            className="btn btn-outline-danger"
                            disabled={saving}
                            onClick={() =>
                                handleDelete(selectedMessage.id)
                            }
                        >
                            Delete
                        </button>
                    </div>
                </div>
            )}

            <div className="admin-panel">
                <div className="row g-3 mb-4">
                    <div className="col-md-8">
                        <input
                            type="search"
                            className="form-control portfolio-input"
                            placeholder="Search messages..."
                            value={search}
                            onChange={event =>
                                setSearch(event.target.value)
                            }
                        />
                    </div>

                    <div className="col-md-4">
                        <select
                            className="form-select portfolio-input"
                            value={filter}
                            onChange={event =>
                                setFilter(event.target.value)
                            }
                        >
                            <option value="All">All Messages</option>
                            <option value="Unread">Unread</option>
                            <option value="Read">Read</option>
                        </select>
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="table admin-table align-middle">
                        <thead>
                            <tr>
                                <th>Sender</th>
                                <th>Subject</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredMessages.map(message => (
                                <tr key={message.id}>
                                    <td>
                                        <strong>
                                            {message.senderName}
                                        </strong>

                                        <div className="small text-muted-custom">
                                            {message.senderEmail}
                                        </div>
                                    </td>

                                    <td>{message.subject}</td>

                                    <td>
                                        {formatMessageDate(
                                            message.createdAt
                                        )}
                                    </td>

                                    <td>
                                        <span
                                            className={
                                                message.isRead
                                                    ? "badge text-bg-secondary"
                                                    : "badge text-bg-primary"
                                            }
                                        >
                                            {message.isRead
                                                ? "Read"
                                                : "Unread"}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="d-flex gap-2">
                                            <button
                                                className="btn btn-sm btn-outline-primary"
                                                title="View message"
                                                aria-label="View message"
                                                disabled={saving}
                                                onClick={() =>
                                                    viewMessage(message)
                                                }
                                            >
                                                <Eye size={16} />
                                            </button>

                                            <button
                                                className="btn btn-sm btn-outline-secondary"
                                                title="Change read status"
                                                aria-label={
                                                    message.isRead
                                                        ? "Mark as unread"
                                                        : "Mark as read"
                                                }
                                                disabled={saving}
                                                onClick={() =>
                                                    changeStatus(
                                                        message.id,
                                                        !message.isRead
                                                    )
                                                }
                                            >
                                                {message.isRead
                                                    ? <Mail size={16} />
                                                    : <MailOpen size={16} />}
                                            </button>

                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                title="Delete message"
                                                aria-label="Delete message"
                                                disabled={saving}
                                                onClick={() =>
                                                    handleDelete(message.id)
                                                }
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredMessages.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="text-center py-5"
                                    >
                                        <Mail
                                            size={40}
                                            className="text-muted-custom mb-3"
                                        />

                                        <p className="text-muted-custom mb-0">
                                            No messages found.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

export default ManageMessages;
