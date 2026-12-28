export function Editor({ setNotes, title, setTitle, content, setContent, isEditorOpen, setIsEditorOpen, isNoteExist, noteIdToEdit }) {
 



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
        return note.id === noteIdToEdit ? { ...note, title: title.trim(), content: content } : note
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
    <div className="editor" style={{ display: isEditorOpen ? 'flex' : 'none' }}>
      <div className="editor-header">
        <h2>{isNoteExist ? 'Note Viewer & Editor' : 'New Note'}</h2>
        <nav className="editor-nav">
          <button
            className="cancel-btn"
            style={{ display: isNoteExist ? 'block' : 'none' }}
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
  );
}