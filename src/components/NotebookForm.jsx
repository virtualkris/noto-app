import cancelIcon from "../assets/cancel.png";

function NotebookForm({
  notebook,
  editNotebookId,
  onChangeNotebook,
  onAddNotebook,
  onUpdateNotebook,
  onCancelNotebook,
  message,
}) {
  return (
    <div className="card notebook-form-card">
      <h2>Notebook</h2>
      <div className="notebook-form">
        <input
          className="input"
          type="text"
          placeholder="Notebook title"
          value={notebook.title}
          onChange={(e) => onChangeNotebook(e.target.value)}
        />
        <button
          className="icon-button primary"
          type="button"
          title={editNotebookId === null ? "Add Notebook" : "Update Notebook"}
          onClick={
            editNotebookId === null
              ? onAddNotebook
              : () => onUpdateNotebook(editNotebookId)
          }
        >
          {editNotebookId === null ? "+" : "S"}
        </button>
        {editNotebookId !== null && (
          <button
            className="icon-button"
            type="button"
            title="Cancel"
            onClick={onCancelNotebook}
          >
            <img className="button-icon-img" src={cancelIcon} alt="" />
          </button>
        )}
      </div>
      {message && <p className="form-message">{message}</p>}
    </div>
  );
}

export default NotebookForm;
