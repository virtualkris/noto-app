import { useEffect, useState } from "react";
import LessonEditor from "./components/LessonEditor.jsx";
import LessonSidebar from "./components/LessonSidebar.jsx";
import LessonViewer from "./components/LessonViewer.jsx";
import LoginPage from "./components/LoginPage.jsx";
import Navbar from "./components/Navbar.jsx";
import NotebookForm from "./components/NotebookForm.jsx";
import NotebookList from "./components/NotebookList.jsx";
import StickyNoteBoard from "./components/StickyNoteBoard.jsx";
import StickyNotes from "./components/StickyNotes.jsx";

const emptyNotebook = {
  id: "",
  title: "",
};

const emptyLoginForm = {
  username: "",
  password: "",
};

function loadSavedItems(itemName, username) {
  if (!username) {
    return [];
  }

  const savedItems = localStorage.getItem(`noto-${itemName}-${username}`);
  const parsedItems = savedItems ? JSON.parse(savedItems) : [];

  if (itemName !== "lessons") {
    return parsedItems;
  }

  return parsedItems.map((lesson) => ({
    ...lesson,
    content:
      lesson.content ||
      (lesson.blocks ? lesson.blocks.map((block) => block.text).join("\n") : ""),
  }));
}

function App() {
  const savedCurrentUser = localStorage.getItem("noto-current-user") || "";

  const [isLoggedIn, setIsLoggedIn] = useState(savedCurrentUser !== "");
  const [currentUser, setCurrentUser] = useState(savedCurrentUser);
  const [authMode, setAuthMode] = useState("login");
  const [loginForm, setLoginForm] = useState(emptyLoginForm);
  const [authMessage, setAuthMessage] = useState("");

  const [notebook, setNotebook] = useState(emptyNotebook);
  const [notebooks, setNotebooks] = useState(() =>
    loadSavedItems("notebooks", savedCurrentUser),
  );
  const [lessons, setLessons] = useState(() =>
    loadSavedItems("lessons", savedCurrentUser),
  );

  const [selectedNotebookId, setSelectedNotebookId] = useState(null);
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [displayMode, setDisplayMode] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");

  const [editNotebookId, setEditNotebookId] = useState(null);
  const [lessonTitle, setLessonTitle] = useState("");
  const [isAddingLessonTitle, setIsAddingLessonTitle] = useState(false);
  const [editLessonTitleId, setEditLessonTitleId] = useState(null);
  const [editorContent, setEditorContent] = useState("");
  const [stickyText, setStickyText] = useState("");
  const [stickyNotes, setStickyNotes] = useState(() =>
    loadSavedItems("sticky-notes", savedCurrentUser),
  );
  const [editingStickyId, setEditingStickyId] = useState(null);
  const [notebookMessage, setNotebookMessage] = useState("");
  const [lessonMessage, setLessonMessage] = useState("");
  const [editorMessage, setEditorMessage] = useState("");
  const [stickyMessage, setStickyMessage] = useState("");

  const generateId = () => Math.random().toString(36).slice(2, 11);

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    localStorage.setItem(`noto-notebooks-${currentUser}`, JSON.stringify(notebooks));
  }, [currentUser, notebooks]);

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    localStorage.setItem(`noto-lessons-${currentUser}`, JSON.stringify(lessons));
  }, [currentUser, lessons]);

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    localStorage.setItem(
      `noto-sticky-notes-${currentUser}`,
      JSON.stringify(stickyNotes),
    );
  }, [currentUser, stickyNotes]);

  const selectedNotebook = notebooks.find(
    (notebookItem) => notebookItem.id === selectedNotebookId,
  );

  const selectedNotebookLessons = lessons.filter(
    (lessonItem) => lessonItem.notebookId === selectedNotebookId,
  );

  const selectedLesson = lessons.find(
    (lessonItem) => lessonItem.id === selectedLessonId,
  );

  function getSavedAccounts() {
    const savedAccounts = localStorage.getItem("noto-accounts");
    return savedAccounts ? JSON.parse(savedAccounts) : [];
  }

  function saveAccounts(accounts) {
    localStorage.setItem("noto-accounts", JSON.stringify(accounts));
  }

  function openUserAccount(username) {
    localStorage.setItem("noto-current-user", username);
    setCurrentUser(username);
    setIsLoggedIn(true);
    setNotebooks(loadSavedItems("notebooks", username));
    setLessons(loadSavedItems("lessons", username));
    setStickyNotes(loadSavedItems("sticky-notes", username));
    setDisplayMode("home");
    setSelectedNotebookId(null);
    setSelectedLessonId(null);
    setNotebookMessage("");
    setLessonMessage("");
    setEditorMessage("");
    setStickyMessage("");
    setLoginForm(emptyLoginForm);
    setAuthMessage("");
  }

  function handleChangeLoginForm(field, value) {
    setLoginForm({
      ...loginForm,
      [field]: value,
    });
  }

  function handleSwitchAuthMode() {
    setAuthMode(authMode === "login" ? "signup" : "login");
    setAuthMessage("");
    setLoginForm(emptyLoginForm);
  }

  function handleSignup() {
    const username = loginForm.username.trim();
    const password = loginForm.password.trim();

    if (username === "" || password === "") {
      setAuthMessage("Please enter a username and password.");
      return;
    }

    const accounts = getSavedAccounts();
    const accountExists = accounts.some((account) => account.username === username);

    if (accountExists) {
      setAuthMessage("Username already exists.");
      return;
    }

    saveAccounts([...accounts, { username, password }]);
    openUserAccount(username);
  }

  function handleLogin() {
    const username = loginForm.username.trim();
    const password = loginForm.password.trim();

    if (username === "" || password === "") {
      setAuthMessage("Please enter your username and password.");
      return;
    }

    const account = getSavedAccounts().find(
      (savedAccount) =>
        savedAccount.username === username && savedAccount.password === password,
    );

    if (!account) {
      setAuthMessage("Invalid username or password.");
      return;
    }

    openUserAccount(username);
  }

  function handleLogout() {
    localStorage.removeItem("noto-current-user");
    setIsLoggedIn(false);
    setCurrentUser("");
    setNotebooks([]);
    setLessons([]);
    setStickyNotes([]);
    setDisplayMode("home");
    setSelectedNotebookId(null);
    setSelectedLessonId(null);
  }

  function handleHome() {
    setDisplayMode("home");
    setSelectedNotebookId(null);
    setSelectedLessonId(null);
    setIsAddingLessonTitle(false);
    setEditLessonTitleId(null);
    setLessonTitle("");
  }

  function handleChangeNotebook(title) {
    setNotebookMessage("");
    setNotebook({
      ...notebook,
      title,
    });
  }

  function handleChangeLessonTitle(title) {
    setLessonMessage("");
    setLessonTitle(title);
  }

  function handleChangeEditorContent(content) {
    setEditorMessage("");
    setEditorContent(content);
  }

  function handleChangeStickyText(text) {
    setStickyMessage("");
    setStickyText(text);
  }

  function handleAddNotebook() {
    if (notebook.title.trim() === "") {
      setNotebookMessage("Notebook title cannot be empty.");
      return;
    }

    const newNotebook = {
      id: generateId(),
      title: notebook.title.trim(),
    };

    setNotebooks([...notebooks, newNotebook]);
    setNotebook(emptyNotebook);
    setNotebookMessage("");
  }

  function handleEditNotebook(id) {
    const notebookToEdit = notebooks.find((notebookItem) => notebookItem.id === id);

    if (!notebookToEdit) {
      return;
    }

    setNotebook(notebookToEdit);
    setEditNotebookId(id);
    setNotebookMessage("");
  }

  function handleUpdateNotebook(id) {
    if (notebook.title.trim() === "") {
      setNotebookMessage("Notebook title cannot be empty.");
      return;
    }

    setNotebooks(
      notebooks.map((notebookItem) =>
        notebookItem.id === id
          ? { ...notebookItem, title: notebook.title.trim() }
          : notebookItem,
      ),
    );
    setNotebook(emptyNotebook);
    setEditNotebookId(null);
    setNotebookMessage("");
  }

  function handleCancelNotebook() {
    setNotebook(emptyNotebook);
    setEditNotebookId(null);
    setNotebookMessage("");
  }

  function handleDeleteNotebook(id) {
    const deletingSelectedNotebook = selectedNotebookId === id;
    const lessonIdsToDelete = lessons
      .filter((lessonItem) => lessonItem.notebookId === id)
      .map((lessonItem) => lessonItem.id);

    setNotebooks(notebooks.filter((notebookItem) => notebookItem.id !== id));
    setLessons(lessons.filter((lessonItem) => lessonItem.notebookId !== id));

    if (lessonIdsToDelete.includes(selectedLessonId)) {
      setSelectedLessonId(null);
    }

    if (deletingSelectedNotebook) {
      setSelectedNotebookId(null);
      setDisplayMode("home");
      setLessonTitle("");
      setIsAddingLessonTitle(false);
      setEditLessonTitleId(null);
      setLessonMessage("");
    }

    if (editNotebookId === id) {
      handleCancelNotebook();
    }
  }

  function handleSelectNotebook(id) {
    const notebookLessons = lessons.filter((lessonItem) => lessonItem.notebookId === id);

    setSelectedNotebookId(id);
    setIsAddingLessonTitle(notebookLessons.length === 0);
    setEditLessonTitleId(null);
    setLessonTitle("");
    setLessonMessage("");
    setEditorMessage("");

    if (notebookLessons.length === 0) {
      setSelectedLessonId(null);
      setDisplayMode("notebook");
      return;
    }

    setSelectedLessonId(notebookLessons[0].id);
    setDisplayMode("lesson-view");
  }

  function handleOpenAddLessonTitle() {
    setLessonTitle("");
    setIsAddingLessonTitle(true);
    setEditLessonTitleId(null);
    setLessonMessage("");
  }

  function handleAddLessonTitle() {
    if (!selectedNotebookId || lessonTitle.trim() === "") {
      setLessonMessage("Lesson title cannot be empty.");
      return;
    }

    const newLesson = {
      id: generateId(),
      notebookId: selectedNotebookId,
      title: lessonTitle.trim(),
      content: "",
    };

    setLessons([newLesson, ...lessons]);
    setLessonTitle("");
    setIsAddingLessonTitle(false);
    setSelectedLessonId(newLesson.id);
    setEditorContent("");
    setDisplayMode("lesson-edit");
    setLessonMessage("");
    setEditorMessage("");
  }

  function handleSelectLesson(id) {
    setSelectedLessonId(id);
    setDisplayMode("lesson-view");
    setIsAddingLessonTitle(false);
    setEditLessonTitleId(null);
    setLessonTitle("");
    setLessonMessage("");
    setEditorMessage("");
  }

  function handleEditLessonTitle(id) {
    const lessonToEdit = lessons.find((lessonItem) => lessonItem.id === id);

    if (!lessonToEdit) {
      return;
    }

    setLessonTitle(lessonToEdit.title);
    setEditLessonTitleId(id);
    setIsAddingLessonTitle(false);
    setLessonMessage("");
  }

  function handleUpdateLessonTitle(id) {
    if (lessonTitle.trim() === "") {
      setLessonMessage("Lesson title cannot be empty.");
      return;
    }

    setLessons(
      lessons.map((lessonItem) =>
        lessonItem.id === id
          ? { ...lessonItem, title: lessonTitle.trim() }
          : lessonItem,
      ),
    );
    setLessonTitle("");
    setEditLessonTitleId(null);
    setLessonMessage("");
  }

  function handleCancelLessonTitle() {
    setLessonTitle("");
    setIsAddingLessonTitle(selectedNotebookLessons.length === 0);
    setEditLessonTitleId(null);
    setLessonMessage("");
  }

  function handleDeleteLesson(id) {
    const lessonToDelete = lessons.find((lessonItem) => lessonItem.id === id);
    const remainingLessons = lessons.filter((lessonItem) => lessonItem.id !== id);

    setLessons(remainingLessons);

    if (!lessonToDelete) {
      return;
    }

    const remainingNotebookLessons = remainingLessons.filter(
      (lessonItem) => lessonItem.notebookId === lessonToDelete.notebookId,
    );

    if (selectedLessonId === id) {
      if (remainingNotebookLessons.length > 0) {
        setSelectedLessonId(remainingNotebookLessons[0].id);
        setDisplayMode("lesson-view");
      } else {
        setSelectedLessonId(null);
        setDisplayMode("notebook");
        setIsAddingLessonTitle(true);
      }
    }

    if (editLessonTitleId === id) {
      setEditLessonTitleId(null);
      setLessonTitle("");
    }
  }

  function handleEditLessonContent() {
    if (!selectedLesson) {
      return;
    }

    setEditorContent(selectedLesson.content);
    setDisplayMode("lesson-edit");
    setEditorMessage("");
  }

  function handleSaveLessonContent() {
    if (!selectedLessonId) {
      return;
    }

    if (editorContent.trim() === "") {
      setEditorMessage("Lesson content cannot be empty.");
      return;
    }

    setLessons(
      lessons.map((lessonItem) =>
        lessonItem.id === selectedLessonId
          ? { ...lessonItem, content: editorContent }
          : lessonItem,
      ),
    );
    setDisplayMode("lesson-view");
    setEditorMessage("");
  }

  function handleCancelLessonEdit() {
    setDisplayMode(selectedLessonId ? "lesson-view" : "notebook");
    setEditorMessage("");
  }

  function handleCloseLesson() {
    setSelectedLessonId(null);
    setDisplayMode("notebook");
    setEditorMessage("");
  }

  function handleAddStickyNote() {
    if (stickyText.trim() === "") {
      setStickyMessage("Sticky note cannot be empty.");
      return;
    }

    if (stickyNotes.length >= 3) {
      setStickyMessage("Sticky note limit reached. Delete or edit an existing note.");
      return;
    }

    const newStickyNote = {
      id: generateId(),
      text: stickyText.trim(),
    };

    setStickyNotes([newStickyNote, ...stickyNotes]);
    setStickyText("");
    setStickyMessage("");
  }

  function handleEditStickyNote(id) {
    const noteToEdit = stickyNotes.find((note) => note.id === id);

    if (!noteToEdit) {
      return;
    }

    setStickyText(noteToEdit.text);
    setEditingStickyId(id);
    setStickyMessage("");
  }

  function handleUpdateStickyNote(id) {
    if (stickyText.trim() === "") {
      setStickyMessage("Sticky note cannot be empty.");
      return;
    }

    setStickyNotes(
      stickyNotes.map((note) =>
        note.id === id ? { ...note, text: stickyText.trim() } : note,
      ),
    );
    setStickyText("");
    setEditingStickyId(null);
    setStickyMessage("");
  }

  function handleDeleteStickyNote(id) {
    setStickyNotes(stickyNotes.filter((note) => note.id !== id));

    if (editingStickyId === id) {
      setStickyText("");
      setEditingStickyId(null);
    }

    setStickyMessage("");
  }

  if (!isLoggedIn) {
    return (
      <LoginPage
        authMode={authMode}
        loginForm={loginForm}
        authMessage={authMessage}
        onChangeLoginForm={handleChangeLoginForm}
        onLogin={handleLogin}
        onSignup={handleSignup}
        onSwitchAuthMode={handleSwitchAuthMode}
      />
    );
  }

  return (
    <div className="app-shell">
      <Navbar onHome={handleHome} onLogout={handleLogout} />

      <main className="main-layout">
        <section className="left-column">
          <NotebookForm
            notebook={notebook}
            editNotebookId={editNotebookId}
            onChangeNotebook={handleChangeNotebook}
            onAddNotebook={handleAddNotebook}
            onUpdateNotebook={handleUpdateNotebook}
            onCancelNotebook={handleCancelNotebook}
            message={notebookMessage}
          />

          <LessonSidebar
            selectedNotebook={selectedNotebook}
            lessons={selectedNotebookLessons}
            selectedLessonId={selectedLessonId}
            lessonTitle={lessonTitle}
            isAddingLessonTitle={isAddingLessonTitle}
            editLessonTitleId={editLessonTitleId}
            onOpenAddLessonTitle={handleOpenAddLessonTitle}
            onChangeLessonTitle={handleChangeLessonTitle}
            onAddLessonTitle={handleAddLessonTitle}
            onSelectLesson={handleSelectLesson}
            onEditLessonTitle={handleEditLessonTitle}
            onUpdateLessonTitle={handleUpdateLessonTitle}
            onCancelLessonTitle={handleCancelLessonTitle}
            onEditNotebook={handleEditNotebook}
            onDeleteNotebook={handleDeleteNotebook}
            onDeleteLesson={handleDeleteLesson}
            message={lessonMessage}
          />
        </section>

        <section className="card display-card">
          <div className="display-main">
            {displayMode === "home" && (
              <NotebookList
                notebooks={notebooks}
                searchQuery={searchQuery}
                selectedNotebookId={selectedNotebookId}
                onSearchChange={setSearchQuery}
                onSelectNotebook={handleSelectNotebook}
                onDeleteNotebook={handleDeleteNotebook}
              />
            )}

            {displayMode === "notebook" && (
              <div className="empty-state">
                <h2>
                  {selectedNotebook ? selectedNotebook.title : "No notebook selected"}
                </h2>
                <p>
                  {selectedNotebookLessons.length === 0
                    ? "Add a lesson to start writing notes."
                    : "Choose a lesson to review."}
                </p>
                <button className="button" type="button" onClick={handleHome}>
                  Home
                </button>
              </div>
            )}

            {displayMode === "lesson-view" && (
              <LessonViewer
                lesson={selectedLesson}
                onEditLesson={handleEditLessonContent}
                onCloseLesson={handleCloseLesson}
                onHome={handleHome}
              />
            )}

            {displayMode === "lesson-edit" && selectedLesson && (
              <LessonEditor
                lesson={selectedLesson}
                editorContent={editorContent}
              onChangeEditorContent={handleChangeEditorContent}
              onSaveLesson={handleSaveLessonContent}
              onCancelEdit={handleCancelLessonEdit}
              message={editorMessage}
            />
            )}
          </div>

          <StickyNoteBoard
            stickyNotes={stickyNotes}
            onEditStickyNote={handleEditStickyNote}
            onDeleteStickyNote={handleDeleteStickyNote}
          />
        </section>

        <StickyNotes
          stickyText={stickyText}
          editingStickyId={editingStickyId}
          onChangeStickyText={handleChangeStickyText}
          onAddStickyNote={handleAddStickyNote}
          onUpdateStickyNote={handleUpdateStickyNote}
          message={stickyMessage}
        />
      </main>
    </div>
  );
}

export default App;
