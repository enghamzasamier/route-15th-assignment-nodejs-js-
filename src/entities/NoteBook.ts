import { Note } from "./Note";
import { NotFoundError } from "../exceptions/NotFoundError";
import { ValidationError } from "../exceptions/ValidationError";

export class NoteBook {
  private static nextId: number = 1;

  public id: number;
  public name: string;
  private notes: Note[];

  constructor(name: string) {
    this.id = NoteBook.nextId++;
    this.name = name;
    this.notes = [];
  }

  public addNote(title: string, content: string, userId: number): Note {
    const duplicate = this.notes.find((n) => n.title === title);
    if (duplicate) {
      throw new ValidationError("title", `A note with title "${title}" already exists in this notebook`);
    }
    const note = new Note(title, content, userId);
    this.notes.push(note);
    return note;
  }

  public removeNote(noteId: number): void {
    const index = this.notes.findIndex((n) => n.id === noteId);
    if (index === -1) {
      throw new NotFoundError("Note", noteId);
    }
    this.notes.splice(index, 1);
  }

  public getNotes(): Note[] {
    return this.notes;
  }
}
