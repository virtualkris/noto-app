import checkIcon from "../assets/check.png";
import closeIcon from "../assets/close.png";

function LessonEditor({
  lesson,
  editorContent,
  onChangeEditorContent,
  onSaveLesson,
  onCancelEdit,
  message,
}) {
  return (
    <div className="editor-view">
      <div className="display-header">
        <div>
          <p className="eyebrow">Editing Lesson</p>
          <h1>{lesson.title}</h1>
        </div>
        <div className="icon-row">
          <button
            className="icon-button primary"
            type="button"
            title="Save Lesson"
            onClick={onSaveLesson}
          >
            <img className="button-icon-img" src={checkIcon} alt="" />
          </button>
          <button
            className="icon-button"
            type="button"
            title="Close"
            onClick={onCancelEdit}
          >
            <img className="button-icon-img" src={closeIcon} alt="" />
          </button>
        </div>
      </div>

      <textarea
        className="lesson-note-input"
        placeholder="Write your lesson notes here..."
        value={editorContent}
        onChange={(e) => onChangeEditorContent(e.target.value)}
      />
      {message && <p className="form-message">{message}</p>}
    </div>
  );
}

export default LessonEditor;
