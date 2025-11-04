import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [newNoteContent, setNewNoteContent] = useState('');

  const loadNotes = async () => {
    try {
      const response = await fetch('http://localhost:7070/notes');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.error('Failed to fetch notes:', error);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleAddNote = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:7070/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 0, content: newNoteContent }),
      });
      setNewNoteContent('');
      loadNotes();
    } catch (error) {
      console.error('Failed to add note:', error);
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await fetch(`http://localhost:7070/notes/${id}`, {
        method: 'DELETE',
      });
      loadNotes();
    } catch (error) {
      console.error('Failed to delete note:', error);
    }
  };

  return (
      <div className="App">
        <div className="notes-header">
          <h1>Notes</h1>
          <button className="refresh-btn" onClick={loadNotes}>↻</button>
        </div>
        <div className="notes-container">
          {notes.map(note => (
              <div className="note-card" key={note.id}>
                <p>{note.content}</p>
                <button className="delete-btn" onClick={() => handleDeleteNote(note.id)}>×</button>
              </div>
          ))}
        </div>
        <form className="new-note-form" onSubmit={handleAddNote}>
          <h2>New Note</h2>
          <textarea
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              required
          ></textarea>
          <button type="submit" className="add-btn">➤</button>
        </form>
      </div>
  );
}

export default App;
