import { useState } from "react";
import Header from "./components/Header";
import NoteList from "./components/NoteList";
import NoteEditor from "./components/NoteEditor";
import type { Note } from "./type";


export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const handleAddNote = () => {
    const newNote: Note = {
      id: Date.now(),
      title: "Untitled Note",
      content: "",
      createdAt: new Date().toLocaleString(),
    };
    setNotes([newNote, ...notes]);
    setSelectedNote(newNote);
  };

  const handleSave = (updated: Note) => {
    setNotes(notes.map((n) => (n.id === updated.id ? updated : n)));
  };

  return (
    <div className="h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <NoteList
          notes={notes}
          onSelect={setSelectedNote}
          selectedId={selectedNote?.id ?? null}
        />
        <NoteEditor note={selectedNote} onSave={handleSave} />
      </div>
      <button
        onClick={handleAddNote}
        className="fixed bottom-6 right-6 bg-blue-600 text-white rounded-full w-14 h-14 text-3xl shadow-md hover:bg-blue-700"
      >
        +
      </button>
    </div>
  );
}
