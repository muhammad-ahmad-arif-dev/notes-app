export function Note({ note, handleNoteEditorOpen }) {
  return (
    <div
      id={note.id}
      className="note"
      onClick={() => handleNoteEditorOpen(note.id)}
    >
      <h3 className="note-title">{note.title}</h3>
      <p>{note.content}</p>
      <div className="fade-overlay">
      </div>
    </div>
  );
}