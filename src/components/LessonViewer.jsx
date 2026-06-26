import closeIcon from "../assets/close.png";
import editIcon from "../assets/pencil.png";

function LessonViewer({ lesson, onEditLesson, onCloseLesson, onHome }) {
  if (!lesson) {
    return (
      <div className="empty-state">
        <h2>Choose a lesson to review.</h2>
        <p>Select a lesson from the left card or return home to view notebooks.</p>
        <button className="button" type="button" onClick={onHome}>
          Home
        </button>
      </div>
    );
  }

  return (
    <div className="lesson-content">
      <div className="display-header">
        <div>
          <p className="eyebrow">Lesson Content</p>
          <h1>{lesson.title}</h1>
        </div>
        <div className="icon-row">
          <button className="icon-button" type="button" title="Edit Lesson" onClick={onEditLesson}>
            <img className="button-icon-img" src={editIcon} alt="" />
          </button>
          <button className="icon-button" type="button" title="Close Lesson" onClick={onCloseLesson}>
            <img className="button-icon-img" src={closeIcon} alt="" />
          </button>
        </div>
      </div>

      <div className="note-page">
        {lesson.content.trim() === "" ? (
          <p className="muted">This lesson does not have content yet.</p>
        ) : (
          <p className="lesson-note-text">{lesson.content}</p>
        )}
      </div>
    </div>
  );
}

export default LessonViewer;
