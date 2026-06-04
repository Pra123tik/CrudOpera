export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) {
  if (!open) return null

  return (
    <div className="modalOverlay" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modalHeader">
          <h3>{title}</h3>
        </div>
        <div className="modalBody">
          <p>{message}</p>
        </div>
        <div className="modalActions">
          <button type="button" className="btn btnGhost" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" className="btn btnDanger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

