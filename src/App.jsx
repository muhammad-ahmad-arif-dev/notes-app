import { useState, useEffect } from 'react';
import './App.css'

const STORAGE_KEY = 'notes';
const DEFAULT_VALUES = [
  {
    id: 1,
    title: 'First Note',
    content: 'This is the content of the first note. You can write anything you want here.'
  },
  {
    id: 2,
    title: 'Second Note',
    content: 'This is the content of the second note. How is this note taking app working for you? You can add more notes by clicking the "New note" button.'
  },
  {
    id: 3,
    title: 'Third Note',
    content: 'This is the content of the third note. You can edit or delete notes as well. Just click on the note to open the editor.'
  },
  {
    id: 4,
    title: 'Fourth Note',
    content: 'This is the content of the fourth note. Did you like this note taking app? You can also search for notes by typing in the search bar.'
  },
  {
    id: 5,
    title: 'Fifth Note',
    content: 'This is the content of the fifth note. I am Muhammad Ahmad the developer of this note taking app. I hope you like it and find it useful.'
  },
  {
    id: 6,
    title: 'Sixth Note',
    content: 'This is the content of the sixth note. last but not least, I would like to thank you for using this note taking app. Your support means a lot to me.'
  }
];

function App() {
  //using lazy initializer funciton for the first time
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_VALUES;
    } catch {
      return DEFAULT_VALUES;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const [isNoteExist, setIsNoteExist] = useState(false);

  const [noteIdToEdit, setNoteIdToEdit] = useState(null);

  const handleNoteEditorOpen = (id) => {
    setIsEditorOpen(true);
    const noteToEdit = notes.find(note => note.id === id);
    if (noteToEdit) {
      setNoteIdToEdit(id);
      setIsNoteExist(true);
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
    } else {
      setIsNoteExist(false);
      setTitle('');
      setContent('');
    }

  };

  const handleNoteEditorCancel = () => {
    setTitle('');
    setContent('');
    setIsEditorOpen(false);
  }

  const handleNoteEditorSave = () => {

    if (!title.trim() || !content.trim()) {
      alert('Please fill in both the title and content fields.');
      return;
    }

    isNoteExist ? updateExistingNote() : createNewNote();

    setTitle('');
    setContent('');
    setIsEditorOpen(false);
  }

  const updateExistingNote = () => {
    setNotes((prevNotes) => {
      return prevNotes.map(note => {
        return note.id === noteIdToEdit ? { ...note, title: title.trim(), content: content} : note
      });
    });
  };

  const createNewNote = () => {
    setNotes((prevNotes) => {
      const newNote = {
        id: crypto.randomUUID(),
        title: title.trim(),
        content: content
      }
      return [newNote, ...prevNotes];
    });
  };

  const handleNoteEditorDelete = () => {
    if (isNoteExist) {
      setNotes((prevNotes) => {
        return prevNotes.filter(note => note.id !== noteIdToEdit);
      });
    } else {
      alert('unknown ERROR');
    }
    setTitle('');
    setContent('');
    setIsEditorOpen(false);
  }

  return (
    <div className="app">
      <title>Notes App</title>

      <header>
        <div className='logo'><h1>Notes App</h1></div>
        <nav>
          <button
            className='new-note-btn'
            onClick={() => handleNoteEditorOpen(null)}
            style={{ display: isEditorOpen ? 'none' : 'block' }}
          >New note</button>
          <button className='menu-btn'>&#8942;</button>
        </nav>
      </header>


      <div className="main">
        <div className="notes-container">

          {notes.map((note) => (
            <div
              key={note.id}
              id={note.id}
              className="note"
              onClick={() => handleNoteEditorOpen(note.id)}
            >
              <h3 className="note-title">{note.title}</h3>
              <p>{note.content}</p>
              <div className="fade-overlay">
              </div>
            </div>
          ))}

        </div>
        <div className="editor" style={{ display: isEditorOpen ? 'flex' : 'none' }}>
          <div className="editor-header">
            <h2>{ isNoteExist? 'Note Viewer & Editor' : 'New Note'}</h2>
            <nav className="editor-nav">
              <button 
                className="cancel-btn"
                style={{ display: isNoteExist ? 'block' : 'none'}}
                onClick={handleNoteEditorDelete}
              >Delete</button>
              <button
                className="cancel-btn"
                onClick={handleNoteEditorCancel}
              >Cancel</button>
              <button
                className="save-btn"
                onClick={handleNoteEditorSave}
              >Save</button>
            </nav>
          </div>
          <input
            type="text"
            className="input-title"
            placeholder="Title"
            value={title}
            onChange={event => setTitle(event.target.value)}
          />
          <textarea
            className="text-area-content"
            placeholder="Write your note here..."
            value={content}
            onChange={event => setContent(event.target.value)}
          ></textarea>
        </div>
      </div>


    </div>
  )
}

export default App
