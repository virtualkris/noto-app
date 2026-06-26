import cancelIcon from "../assets/cancel.png";
import deleteIcon from "../assets/delete.png";
import editIcon from "../assets/pencil.png";

function LessonSidebar({
  selectedNotebook,
  lessons,
  selectedLessonId,
  lessonTitle,
  isAddingLessonTitle,
  editLessonTitleId,
  onOpenAddLessonTitle,
  onChangeLessonTitle,
  onAddLessonTitle,
  onSelectLesson,
  onEditLessonTitle,
  onUpdateLessonTitle,
  onCancelLessonTitle,
  onEditNotebook,
  onDeleteNotebook,
  onDeleteLesson,
  message,
}) {
  if (!selectedNotebook) {
    return (
      <div className="card work-card">
        <p className="muted">Select a notebook to view lessons.</p>
      </div>
    );
  }

  return (
    <div className="card work-card">
      <div className="notebook-header">
        <h2>{selectedNotebook.title}</h2>
        <div className="icon-row">
          <button
            className="icon-button primary"
            type="button"
            title="Add Lesson"
            onClick={onOpenAddLessonTitle}
          >
            +
          </button>
          <button
            className="icon-button"
            type="button"
            title="Edit Notebook"
            onClick={() => onEditNotebook(selectedNotebook.id)}
          >
            <img className="button-icon-img" src={editIcon} alt="" />
          </button>
          <button
            className="icon-button danger"
            type="button"
            title="Delete Notebook"
            onClick={() => onDeleteNotebook(selectedNotebook.id)}
          >
            <img className="button-icon-img" src={deleteIcon} alt="" />
          </button>
        </div>
      </div>

      {(isAddingLessonTitle || lessons.length === 0 || editLessonTitleId) && (
        <div className="lesson-title-form">
          <input
            className="input"
            type="text"
            placeholder="Lesson title"
            value={lessonTitle}
            onChange={(e) => onChangeLessonTitle(e.target.value)}
          />
          <button
            className="icon-button primary"
            type="button"
            title={editLessonTitleId ? "Update Lesson Title" : "Add Lesson"}
            onClick={
              editLessonTitleId
                ? () => onUpdateLessonTitle(editLessonTitleId)
                : onAddLessonTitle
            }
          >
            {editLessonTitleId ? "S" : "+"}
          </button>
          {(isAddingLessonTitle || editLessonTitleId) && (
            <button
              className="icon-button"
              type="button"
              title="Cancel"
              onClick={onCancelLessonTitle}
            >
              <img className="button-icon-img" src={cancelIcon} alt="" />
            </button>
          )}
        </div>
      )}

      {message && <p className="form-message">{message}</p>}

      {lessons.length > 0 && (
        <ul className="lesson-list">
          {lessons.map((lesson) => (
            <li
              className={
                selectedLessonId === lesson.id ? "lesson-item selected" : "lesson-item"
              }
              key={lesson.id}
            >
              <button
                className="lesson-open"
                type="button"
                onClick={() => onSelectLesson(lesson.id)}
              >
                {lesson.title}
              </button>
              <button
                className="icon-button"
                type="button"
                title="Edit Lesson Title"
                onClick={() => onEditLessonTitle(lesson.id)}
              >
                <img className="button-icon-img" src={editIcon} alt="" />
              </button>
              <button
                className="icon-button danger"
                type="button"
                title="Delete Lesson"
                onClick={() => onDeleteLesson(lesson.id)}
              >
                <img className="button-icon-img" src={deleteIcon} alt="" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LessonSidebar;
