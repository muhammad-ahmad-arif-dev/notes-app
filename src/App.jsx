import { useState, useEffect } from 'react';
import { Notes } from './components/Notes';
import { Header } from './components/Header';
import { Editor } from './components/Editor';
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


  return (
    <div className="app">

      <title>Notes App</title>
      <Header handleNoteEditorOpen={handleNoteEditorOpen} isEditorOpen={isEditorOpen} />

      <div className="main">
        <Notes 
          notes={notes} 
          handleNoteEditorOpen={handleNoteEditorOpen} />
        <Editor
          notes={notes}
          setNotes={setNotes}
          title={title}
          content={content}
          isEditorOpen={isEditorOpen}
          isNoteExist={isNoteExist}
          noteIdToEdit={noteIdToEdit} />

      </div>
    </div>
  )
}

export default App
