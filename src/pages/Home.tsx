import { Link } from "react-router-dom";

import NoteCard from "../components/NoteCard";
import { useNotes } from "../hooks/useNotes";

export default function Home() {
  const { state } = useNotes();

  if (state.loading) {
    return <p className="text-zinc-500">Loading notes...</p>;
  }

  if (!state.notes.length) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-xl font-semibold mb-2">No notes yet</h2>
        <p className="text-zinc-500 mb-4">Start by creating your first note</p>
        <Link
          to="/new"
          className="inline-block px-4 py-2 bg-black text-white rounded-lg"
        >
          Create Note
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {state.notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
}
