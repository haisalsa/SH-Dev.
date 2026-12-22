import { useEffect, useRef } from "react";
import { Trash2, X } from "lucide-react";

function DeleteConfirmation({
  recordName,
  singular,
  onConfirm,
  onCancel,
  isDeleting,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="delete-confirmation-dialog"
      aria-labelledby="delete-confirmation-title"
      aria-describedby="delete-confirmation-description"
      onCancel={(event) => {
        event.preventDefault();

        if (!isDeleting) {
          onCancel();
        }
      }}
    >
      <button
        type="button"
        className="delete-dialog-close"
        onClick={onCancel}
        disabled={isDeleting}
        aria-label="Close confirmation"
      >
        <X size={20} />
      </button>

      <div className="delete-dialog-icon">
        <Trash2 size={36} />
        <span aria-hidden="true">✧</span>
      </div>

      <h2 id="delete-confirmation-title">Delete {singular}?</h2>

      <p id="delete-confirmation-description">
        Are you sure you want to delete <strong>{recordName}</strong>? This
        action cannot be undone.
      </p>

      <div className="delete-dialog-actions">
        <button
          type="button"
          className="management-cancel-button"
          onClick={onCancel}
          disabled={isDeleting}
          autoFocus
        >
          Cancel
        </button>

        <button
          type="button"
          className="delete-confirm-button"
          onClick={onConfirm}
          disabled={isDeleting}
        >
          {isDeleting ? (
            <span className="management-saving-cat">🐱</span>
          ) : (
            <Trash2 size={17} />
          )}

          {isDeleting ? "Deleting..." : "Yes, Delete"}
        </button>
      </div>
    </dialog>
  );
}

export default DeleteConfirmation;
