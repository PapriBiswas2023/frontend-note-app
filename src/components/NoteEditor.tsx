import { Note } from "../type";
import { useState, useEffect } from "react";

interface NoteEditorProps {
  note: Note | null;
  onSave: (updated: Note) => void;
}

export default function NoteEditor({ note, onSave }: NoteEditorProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  if (!note) return <div className="flex-1 p-6 text-gray-500">Select or create a note</div>;

  const handleSave = () => {
    onSave({ ...note, title, content });
  };

  return (
    <div className="flex-1 p-6 flex flex-col">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="text-2xl font-semibold mb-4 border-b focus:outline-none"
        placeholder="Note title..."
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="flex-1 resize-none border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Write your thoughts..."
      />
      <button
        onClick={handleSave}
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md self-end hover:bg-blue-700 transition"
      >
        Save
      </button>
    </div>
  );
}
