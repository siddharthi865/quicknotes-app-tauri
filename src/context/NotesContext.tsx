import React, { createContext, useReducer, useEffect, Dispatch } from "react";

import { loadNotes, saveNotes } from "../services/storage";
import { Note } from "../types/note";

type State = {
  notes: Note[];
  loading: boolean;
};

type NotesContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

type Action =
  | { type: "SET_NOTES"; payload: Note[] }
  | { type: "ADD"; payload: Note }
  | { type: "UPDATE"; payload: Note }
  | { type: "DELETE"; payload: string };

const initialState: State = {
  notes: [],
  loading: true,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_NOTES":
      return { notes: action.payload, loading: false };
    case "ADD":
      return { ...state, notes: [action.payload, ...state.notes] };
    case "UPDATE":
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === action.payload.id ? action.payload : n,
        ),
      };
    case "DELETE":
      return {
        ...state,
        notes: state.notes.filter((n) => n.id !== action.payload),
      };
    default:
      return state;
  }
}

export const NotesContext = createContext<NotesContextType | null>(null);

export const NotesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    loadNotes().then((notes) =>
      dispatch({ type: "SET_NOTES", payload: notes }),
    );
  }, []);

  useEffect(() => {
    if (!state.loading) saveNotes(state.notes);
  }, [state.notes]);

  return (
    <NotesContext.Provider value={{ state, dispatch }}>
      {children}
    </NotesContext.Provider>
  );
};
