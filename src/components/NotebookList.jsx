import deleteIcon from "../assets/delete.png";
import notebookIcon from "../assets/notebook.png";
import searchIcon from "../assets/search.png";

function NotebookList({
  notebooks,
  searchQuery,
  selectedNotebookId,
  onSearchChange,
  onSelectNotebook,
  onDeleteNotebook,
}) {
  const filteredNotebooks = notebooks.filter((notebook) =>
    notebook.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="home-view">
      <div className="search-row">
        <input
          className="input"
          type="text"
          placeholder="Search notebooks"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <button className="icon-button primary" type="button" title="Search">
          <img className="button-icon-img" src={searchIcon} alt="" />
        </button>
      </div>

      {filteredNotebooks.length === 0 && (
        <div className="empty-state">
          <h2>No notebooks found</h2>
          <p>Add a notebook to start taking notes.</p>
        </div>
      )}

      <ul className="notebook-grid">
        {filteredNotebooks.map((notebook) => (
          <li
            className={
              selectedNotebookId === notebook.id
                ? "notebook-card selected"
                : "notebook-card"
            }
            key={notebook.id}
          >
            <button
              className="notebook-open"
              type="button"
              onClick={() => onSelectNotebook(notebook.id)}
            >
              <span className="notebook-icon">
                <img src={notebookIcon} alt="" />
              </span>
              <span>{notebook.title}</span>
            </button>
            <button
              className="icon-button danger"
              type="button"
              title="Delete Notebook"
              onClick={() => onDeleteNotebook(notebook.id)}
            >
              <img className="button-icon-img" src={deleteIcon} alt="" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotebookList;
