import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faPen,
  faXmark,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

// import "./App.css";
import "./note.css";
import { useEffect } from "react";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [editId, setEditId] = useState(null);
  const [title, setTitle] = useState("");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  const [text, setText] = useState("");

  function addNotes() {
    if (text.trim() === "") return;
    if (editId !== null) {
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, title: title, text: text } : note,
        ),
      );
      setEditId(null);
    } else {
      setNotes([
        ...notes,
        { title: title, text: text, id: Date.now(), isDone: false },
      ]);
    }
    setText("");
    setTitle("");
  }

  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  function editNote(note) {
    setText(note.text);
    setTitle(note.title);
    setEditId(note.id);
  }

  function markAsDone(id) {
    setNotes(
      notes.map((note) => {
        return note.id === id ? { ...note, isDone: !note.isDone } : note;
      }),
    );
  }

  return (
    <>
      <div className="container">
        <h1>Notes App</h1>
        <div className="note-box">
          <div className="add">
            {/* <span >Notes</span> */}
            <input
              type="text"
              value={title}
              placeholder="Enter Title"
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              placeholder="Write your notes here..."
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button className="add-note" onClick={addNotes}>
              submit
            </button>
          </div>

          <div className="notes">
            {notes.map((note) => {
              return (
                <p key={note.id} className="note-desc">
                  <span> {note.title} </span>
                  <span
                    style={{
                      textDecoration: note.isDone ? "line-through" : "none",
                    }}
                  >
                    {note.text}{" "}
                  </span>
                  <span className="btns">
                    <button onClick={() => deleteNote(note.id)}>
                      {" "}
                      <FontAwesomeIcon
                        icon={faTrash}
                        className="add-icon"
                      />{" "}
                    </button>
                    <button onClick={() => editNote(note)}>
                      <FontAwesomeIcon icon={faPen} className="add-icon" />
                    </button>
                    <button onClick={() => markAsDone(note.id)}>
                      {note.isDone === true ? (
                        <FontAwesomeIcon icon={faXmark} className="add-icon" />
                      ) : (
                        <FontAwesomeIcon className="add-icon" icon={faCheck} />
                      )}
                    </button>
                  </span>
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
