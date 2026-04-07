import "./App.css";

import { RouterProvider } from "react-router-dom";

import { NotesProvider } from "./context/NotesContext";
import { router } from "./app/routes";

export default function App() {
  return (
    <NotesProvider>
      <div className="h-screen flex bg-zinc-50 text-zinc-900">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-white p-4 flex flex-col">
          <h1 className="text-xl font-semibold tracking-tight mb-6">
            QuickNotes
          </h1>

          <nav className="space-y-2">
            <a
              href="/"
              className="block px-3 py-2 rounded-lg hover:bg-zinc-100 transition"
            >
              Notes
            </a>
            <a
              href="/new"
              className="block px-3 py-2 rounded-lg bg-black text-white hover:bg-zinc-800 transition"
            >
              + New Note
            </a>
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-2xl mx-auto">
            <RouterProvider router={router} />
          </div>
        </main>
      </div>
    </NotesProvider>
  );
}
