import {
  BaseDirectory,
  readTextFile,
  writeTextFile,
} from "@tauri-apps/plugin-fs";

import { Note } from "../types/note";

const FILE_NAME = "notes.json";

export async function loadNotes(): Promise<Note[]> {
  try {
    const data = await readTextFile(FILE_NAME, {
      baseDir: BaseDirectory.AppData,
    });
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function saveNotes(notes: Note[]) {
  await writeTextFile(FILE_NAME, JSON.stringify(notes), {
    baseDir: BaseDirectory.AppData,
  });
}
