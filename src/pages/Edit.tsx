import { useParams, useNavigate } from "react-router-dom";

import NoteEditor from "../components/NoteEditor";
import { useNotes } from "../hooks/useNotes";

export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useNotes();

  const note = state.notes.find((n) => n.id === id);

  return (
    <NoteEditor
      initial={note}
      onSave={(n) => {
        dispatch({ type: note ? "UPDATE" : "ADD", payload: n });
        navigate("/");
      }}
    />
  );
}
