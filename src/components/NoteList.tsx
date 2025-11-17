import { Note } from "../type";

interface NoteListProps {
  notes: Note[];
  onSelect: (note: Note) => void;
  selectedId: number | null;
}

export default function NoteList({ notes, onSelect, selectedId }: NoteListProps) {
  return (
    <aside className="w-1/3 border-r border-gray-300 bg-gray-50 overflow-y-auto">
      {notes.map((note) => (
        <div
          key={note.id}
          className={`p-4 cursor-pointer hover:bg-blue-100 ${
            selectedId === note.id ? "bg-blue-200" : ""
          }`}
          onClick={() => onSelect(note)}
        >
          <h2 className="font-semibold">{note.title}</h2>
          <p className="text-sm text-gray-600 truncate">{note.content}</p>
          <span className="text-xs text-gray-400">{note.createdAt}</span>
        </div>
      ))}
    </aside>
  );
}
