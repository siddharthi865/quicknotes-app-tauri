import { useState } from "react";

import { Note } from "../types/note";

interface Props {
  initial?: Note;
  onSave: (note: Note) => void;
}

export default function NoteEditor({ initial, onSave }: Props) {
  const [title, setTitle] = useState(initial?.title || "");
  const [content, setContent] = useState(initial?.content || "");

  function handleSave() {
    const note: Note = {
      id: initial?.id || crypto.randomUUID(),
      title,
      content,
      createdAt: initial?.createdAt || Date.now(),
    };
    onSave(note);
  }

  return (
    <div className="space-y-6">
      <input
        className="w-full text-2xl font-semibold bg-transparent outline-none border-b pb-2 focus:border-black"
        placeholder="Untitled note..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full h-64 resize-none bg-white p-4 rounded-xl border shadow-sm focus:outline-none focus:ring-2 focus:ring-black/10"
        placeholder="Start writing your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div className="flex gap-3">
        <button
          onClick={handleSave}
          className="px-5 py-2 rounded-lg bg-black text-white hover:bg-zinc-800 transition"
        >
          Save
        </button>
      </div>
    </div>
  );
}
