import { ValidationError } from "../exceptions/ValidationError";
import { NoteBook } from "./NoteBook";

export class User {
  private static nextId: number = 1;

  protected id: number;
  protected name: string;
  protected email: string;
  private password: string;
  protected phone: string;
  protected age: number;
  private notebooks: NoteBook[];

  constructor(
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    if (age < 18 || age > 60) {
      throw new ValidationError(
        "age",
        `Age must be between 18 and 60. Received: ${age}`
      );
    }
    this.id = User.nextId++;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.age = age;
    this.notebooks = [];
  }

  public displayInfo(): void {
    console.log(`User ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this.age}`);
  }

  public addNoteBook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }

  public getNoteBooks(): NoteBook[] {
    return this.notebooks;
  }
}
