import checkIcon from "../assets/check.png";

function StickyNotes({
  stickyText,
  editingStickyId,
  onChangeStickyText,
  onAddStickyNote,
  onUpdateStickyNote,
  message,
}) {
  return (
    <section className="card sticky-card">
      <h2>Sticky Notes</h2>
      <p className="muted">Maximum of 3 sticky notes.</p>

      <div className="sticky-input-card">
        <textarea
          className="sticky-input"
          placeholder="Write a quick reminder..."
          value={stickyText}
          onChange={(e) => onChangeStickyText(e.target.value)}
        />
        <button
          className="icon-button primary sticky-add-button"
          type="button"
          title={editingStickyId ? "Update Sticky Note" : "Add Sticky Note"}
          onClick={
            editingStickyId
              ? () => onUpdateStickyNote(editingStickyId)
              : onAddStickyNote
          }
        >
          <img className="button-icon-img" src={checkIcon} alt="" />
        </button>
      </div>

      {message && <p className="form-message">{message}</p>}
    </section>
  );
}

export default StickyNotes;
