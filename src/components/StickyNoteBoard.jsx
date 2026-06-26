import deleteIcon from "../assets/delete.png";
import editIcon from "../assets/pencil.png";

function StickyNoteBoard({ stickyNotes, onEditStickyNote, onDeleteStickyNote }) {
  if (stickyNotes.length === 0) {
    return null;
  }

  return (
    <div className="sticky-board">
      <h2>Reminders</h2>
      <div className="sticky-board-list">
        {stickyNotes.map((note) => (
          <div className="sticky-note compact" key={note.id}>
            <p>{note.text}</p>
            <div className="sticky-actions">
              <button
                className="icon-button"
                type="button"
                title="Edit Sticky Note"
                onClick={() => onEditStickyNote(note.id)}
              >
                <img className="button-icon-img" src={editIcon} alt="" />
              </button>
              <button
                className="icon-button danger"
                type="button"
                title="Delete Sticky Note"
                onClick={() => onDeleteStickyNote(note.id)}
              >
                <img className="button-icon-img" src={deleteIcon} alt="" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StickyNoteBoard;
