import { Note } from './Note';

export function Notes({notes, handleNoteEditorOpen}) {
  return (
    <div className="notes-container">
      {notes.map((note) => (
        <Note key={note.id} note={note} handleNoteEditorOpen={handleNoteEditorOpen} />
      ))}
    </div>
  );
}