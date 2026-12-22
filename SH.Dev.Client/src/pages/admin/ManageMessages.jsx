import { useState, useEffect } from "react";

import {
  Mail,
  MailOpen,
  Trash2,
  Eye,
  X,
  Search,
  Inbox,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  getMessages,
  updateMessageStatus,
  deleteMessage,
} from "../../services/adminService";

import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";
import DeleteConfirmation from "../../components/admin/DeleteConfirmation";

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
  const [deleteTarget, setDeleteTarget] = useState(null);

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

      setMessages((previous) =>
        previous.map((message) =>
          message.id === id ? { ...message, isRead } : message,
        ),
      );

      setSelectedMessage((previous) =>
        previous?.id === id ? { ...previous, isRead } : previous,
      );

      showFeedback(
        isRead ? "Message marked as read." : "Message marked as unread.",
        "success",
      );
    } catch (err) {
      console.error(err);

      showFeedback("Unable to update message status.", "danger");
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

  function requestDelete(message) {
    if (saving) return;

    setDeleteTarget(message);
  }

  async function confirmDelete() {
    if (!deleteTarget || saving) return;

    try {
      await handleDelete(deleteTarget.id);
    } finally {
      setDeleteTarget(null);
    }
  }

  async function handleDelete(id) {
    if (saving) return;

    setSaving(true);

    try {
      await deleteMessage(id);

      setMessages((previous) =>
        previous.filter((message) => message.id !== id),
      );

      setSelectedMessage((previous) => (previous?.id === id ? null : previous));

      showFeedback("Message deleted successfully.", "success");
    } catch (err) {
      console.error(err);

      showFeedback("Unable to delete message.", "danger");
    } finally {
      setSaving(false);
    }
  }

  function formatMessageDate(date) {
    return new Date(date).toLocaleString("en-MY", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  const unreadCount = messages.filter((message) => !message.isRead).length;

  const filteredMessages = messages.filter((message) => {
    const keyword = search.toLowerCase();

    const matchesSearch = [
      message.senderName,
      message.senderEmail,
      message.subject,
      message.message,
    ].some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(keyword),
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
    <div className="messages-management-page">
      {/* Page Header */}
      <div className="management-page-header">
        <div className="management-heading">
          <span className="management-eyebrow">✧ PORTFOLIO MANAGEMENT</span>

          <h1>Messages</h1>

          <p>Manage messages received from your portfolio visitors.</p>

          <div className="messages-summary">
            <span className="management-record-count">
              {messages.length} messages
            </span>

            <span className="messages-unread-count">{unreadCount} unread</span>
          </div>
        </div>
      </div>

      {/* Feedback */}
      {feedback && (
        <div
          className={`management-feedback ${
            feedbackType === "success" ? "feedback-success" : "feedback-error"
          }`}
          role="alert"
        >
          <div className="management-feedback-icon">
            {feedbackType === "success" ? (
              <CheckCircle2 size={22} />
            ) : (
              <AlertCircle size={22} />
            )}
          </div>

          <div className="management-feedback-content">
            <strong>
              {feedbackType === "success" ? "Success!" : "Something went wrong"}
            </strong>

            <p>{feedback}</p>
          </div>

          <button
            className="management-feedback-close"
            onClick={() => setFeedback("")}
            aria-label="Dismiss feedback"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Selected Message */}
      {selectedMessage && (
        <div className="management-form-panel mb-4">
          <div className="management-form-header">
            <div className="management-form-heading">
              <span className="management-eyebrow">✧ MESSAGE DETAILS</span>

              <h2>{selectedMessage.subject}</h2>

              <p>{formatMessageDate(selectedMessage.createdAt)}</p>
            </div>

            <button
              className="management-form-close"
              onClick={() => setSelectedMessage(null)}
              aria-label="Close message"
            >
              <X size={18} />
            </button>
          </div>

          <div className="message-sender-card">
            <div className="message-sender-icon">
              <Mail size={24} />
            </div>

            <div className="message-sender-info">
              <strong>{selectedMessage.senderName}</strong>

              <a href={`mailto:${selectedMessage.senderEmail}`}>
                {selectedMessage.senderEmail}
              </a>
            </div>
          </div>

          <div className="message-body-new">{selectedMessage.message}</div>

          <div className="management-form-actions">
            <button
              className="management-cancel-button"
              disabled={saving}
              onClick={() =>
                changeStatus(selectedMessage.id, !selectedMessage.isRead)
              }
            >
              <Mail size={16} />
              Mark as {selectedMessage.isRead ? "Unread" : "Read"}
            </button>

            <button
              className="delete-confirm-button"
              disabled={saving}
              onClick={() => requestDelete(selectedMessage)}
            >
              <Trash2 size={16} />
              Delete Message
            </button>
          </div>
        </div>
      )}

      {/* Inbox */}
      <div className="management-list-panel">
        <div className="management-list-toolbar">
          <div className="management-list-heading">
            <h2>Inbox ✧</h2>

            <p>
              Showing {filteredMessages.length} of {messages.length} messages
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="messages-filter-toolbar">
          <div className="management-search">
            <Search size={18} className="management-search-icon" />

            <input
              type="search"
              className="portfolio-input"
              placeholder="Search messages..."
              aria-label="Search messages"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                className="management-search-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <select
            className="messages-filter-select"
            aria-label="Filter messages"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Messages</option>
            <option value="Unread">Unread</option>
            <option value="Read">Read</option>
          </select>
        </div>

        {/* Messages Table */}
        <div className="table-responsive management-table-wrapper">
          <table className="table management-table messages-table">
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
              {filteredMessages.map((message) => (
                <tr
                  key={message.id}
                  className={!message.isRead ? "message-row-unread" : ""}
                >
                  <td>
                    <strong>{message.senderName}</strong>

                    <div className="message-sender-email">
                      {message.senderEmail}
                    </div>
                  </td>

                  <td>{message.subject}</td>

                  <td>{formatMessageDate(message.createdAt)}</td>

                  <td>
                    <span
                      className={`management-status ${
                        message.isRead ? "status-neutral" : "status-unread"
                      }`}
                    >
                      {message.isRead ? (
                        <MailOpen size={12} />
                      ) : (
                        <Mail size={12} />
                      )}

                      {message.isRead ? "Read" : "Unread"}
                    </span>
                  </td>

                  <td>
                    <div className="management-table-actions">
                      <button
                        className="management-action-button action-edit"
                        title="View message"
                        aria-label="View message"
                        disabled={saving}
                        onClick={() => viewMessage(message)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        className="management-action-button action-mail"
                        title={
                          message.isRead ? "Mark as unread" : "Mark as read"
                        }
                        aria-label={
                          message.isRead ? "Mark as unread" : "Mark as read"
                        }
                        disabled={saving}
                        onClick={() =>
                          changeStatus(message.id, !message.isRead)
                        }
                      >
                        {message.isRead ? (
                          <Mail size={16} />
                        ) : (
                          <MailOpen size={16} />
                        )}
                      </button>

                      <button
                        className="management-action-button action-delete"
                        title="Delete message"
                        aria-label="Delete message"
                        disabled={saving}
                        onClick={() => requestDelete(message)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredMessages.length === 0 && (
                <tr>
                  <td colSpan={5}>
                    <div className="management-empty-state">
                      <div className="management-empty-icon">
                        <Inbox size={36} />
                        <span>✧</span>
                      </div>

                      <h3>No messages found</h3>

                      <p>
                        {messages.length === 0
                          ? "Your inbox is empty for now."
                          : "Try changing your search or filter."}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="dashboard-signature">Made with a little magic ✧</p>

      {deleteTarget && (
        <DeleteConfirmation
          recordName={deleteTarget.subject || "this message"}
          singular="Message"
          onConfirm={confirmDelete}
          onCancel={() => {
            if (!saving) {
              setDeleteTarget(null);
            }
          }}
          isDeleting={saving}
        />
      )}
    </div>
  );
}

export default ManageMessages;
