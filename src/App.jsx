import './App.css'

function App() {
  return (
    <div className="app">
      <title>Notes App</title>

      <header>
        <div className='logo'><h1>Notes App</h1></div>
        <nav>
          <button className='menu-btn'>&#8942;</button>
        </nav>
      </header>


      <div className="main">
        <div className="notes-container">
          <div className="note">
            <h3 className="note-title">today diary</h3>
            <p>today i went to school despite the holidays i had to come back early</p>
            <div className="fade-overlay">
            </div>
          </div>
          <div className="note">
            <h3 className="note-title">todaas dfasy diary</h3>
            <p>today i went to school despite the holidays i had to come back earlytoday i went to school despite the holidays i had to come back early</p>
            <div className="fade-overlay">
            </div>
          </div>
          <div className="note">
            <h3 className="note-title">today diary</h3>
            <p>today i went to school despite the holidays i had to come back early</p>
            <div className="fade-overlay">
            </div>
          </div>
          <div className="note">
            <h3 className="note-title">today</h3>
            <p>today i went to school despite the holidays i had to come back early</p>
            <div className="fade-overlay">
            </div>
          </div>
          <div className="note">
            <h3 className="note-title">today diary</h3>
            <p>today i went to school dtoday i went to school despite the holidays i had to come back earlytoday i went to school despite the holidays i had to come back earlyespite the holidays i had to come back early</p>
            <div className="fade-overlay">
            </div>
          </div>
          <div className="note">
            <h3 className="note-title">today diary</h3>
            <p>today despite the holidays i had to come back early</p>
            <div className="fade-overlay">
            </div>
          </div>
          <div className="note">
            <h3 className="note-title">today diary of babom</h3>
            <p>today i went to school despite the holidays i had to comholidays i had to come back early</p>
            <div className="fade-overlay">
            </div>
          </div>
          <div className="note">
            <h3 className="note-title">today diary</h3>
            <p>today i went tholidays i had to comholidays i had to comholidays i had to comholidays i had to como school despite the holidays i had to come back early</p>
            <div className="fade-overlay">
            </div>
          </div>
        </div>

        <div className="editor">
          <div className="editor-header">
            <h2>Note Editor</h2>
            <nav className="editor-nav">
              <button className="cancel-btn">Delete</button>
              <button className="cancel-btn">Cancel</button>
              <button className="save-btn">Save</button>
            </nav>
          </div>
          <input type="text" className="text-area-heading" placeholder="Title" />
          <textarea className="text-area-content" placeholder="Write your note here..."></textarea>
        </div>
      </div>


    </div>
  )
}

export default App
