import { Link } from "react-router-dom";

import { Note } from "../types/note";

export default function NoteCard({ note }: { note: Note }) {
  return (
    <Link
      to={`/edit/${note.id}`}
      className="block p-4 rounded-2xl border bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <h2 className="font-semibold text-lg mb-1">{note.title || "Untitled"}</h2>

      <p className="text-sm text-zinc-500 line-clamp-2">
        {note.content || "No content"}
      </p>

      <span className="text-xs text-zinc-400 mt-2 block">
        {new Date(note.createdAt).toLocaleDateString()}
      </span>
    </Link>
  );
}
