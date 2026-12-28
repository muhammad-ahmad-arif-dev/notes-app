export function Header({ handleNoteEditorOpen, isEditorOpen }) {
  return (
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
  );
}