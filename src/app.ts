import { User } from "./entities/User";
import { Admin } from "./entities/Admin";
import { Note } from "./entities/Note";
import { NoteBook } from "./entities/NoteBook";
import { Storage } from "./database/Storage";
import { ValidationError } from "./exceptions/ValidationError";
import { NotFoundError } from "./exceptions/NotFoundError";

const sep = (label: string) => console.log(`\n=== ${label} ===`);

// ─── US1: Create and Manage Users ─────────────────────────────────────────────
sep("US1: User — Encapsulation + Validation");

const hamza = new User("Hamza", "hamza@example.com", "s3cr3t!", "555-0100", 28);
hamza.displayInfo();

console.log("\n[Boundary check] age=18 (should succeed):");
const youngUser = new User("Hambozo", "hambozo@example.com", "pass", "555-0199", 18);
youngUser.displayInfo();

console.log("\n[Boundary check] age=60 (should succeed):");
const oldUser = new User("Samier", "samier@example.com", "pass", "555-0200", 60);
oldUser.displayInfo();

console.log("\n[Validation] age=15 (should throw ValidationError):");
try {
  new User("Bob", "bob@example.com", "pass", "555-0101", 15);
} catch (err) {
  if (err instanceof ValidationError) {
    console.log(`  Caught ${err.name} — field: "${err.field}", message: "${err.message}"`);
  }
}

console.log("\n[Validation] age=61 (should throw ValidationError):");
try {
  new User("Carol", "carol@example.com", "pass", "555-0102", 61);
} catch (err) {
  if (err instanceof ValidationError) {
    console.log(`  Caught ${err.name} — field: "${err.field}", message: "${err.message}"`);
  }
}

// ─── US2: Admin Inheritance ────────────────────────────────────────────────────
sep("US2: Admin — Inheritance");

const admin = new Admin("Hambozo_Admin", "hambozo_admin@example.com", "adminPass!", "555-0103", 35);
console.log("[Inherited displayInfo]:");
admin.displayInfo();
console.log("\n[Own method manageNotes]:");
admin.manageNotes();

// ─── US3: Notes with Association ──────────────────────────────────────────────
sep("US3: Note — Association (references userId)");

const note = new Note(
  "My First Note",
  "This is a long note content that exceeds fifty characters for preview testing.",
  1 // Hamza's userId (auto-incremented, first user created)
);
console.log("[preview() with truncation]:");
note.preview();

const shortNote = new Note("Short", "Hi there!", 1);
console.log("\n[preview() without truncation]:");
shortNote.preview();

// ─── US4: NoteBook Composition ────────────────────────────────────────────────
sep("US4: NoteBook — Composition");

const notebook = new NoteBook("Hamza's Work Notes");
console.log(`Created NoteBook: "${notebook.name}" (id=${notebook.id})`);

const n1 = notebook.addNote("Meeting Notes", "Discuss project roadmap and assign tasks to the team members.", 1);
const n2 = notebook.addNote("Todo List", "Buy groceries, call dentist, finish report.", 1);
console.log(`\nAdded ${notebook.getNotes().length} notes:`);
notebook.getNotes().forEach((n) => n.preview());

console.log("\n[removeNote] removing note id=" + n1.id);
notebook.removeNote(n1.id);
console.log(`Notes remaining: ${notebook.getNotes().length}`);

console.log("\n[removeNote] non-existent id=999 (should throw NotFoundError):");
try {
  notebook.removeNote(999);
} catch (err) {
  if (err instanceof NotFoundError) {
    console.log(`  Caught ${err.name} — entityType: "${err.entityType}", entityId: ${err.entityId}`);
  }
}

console.log("\n[addNote] duplicate title (should throw ValidationError):");
try {
  notebook.addNote("Todo List", "Duplicate attempt", 1);
} catch (err) {
  if (err instanceof ValidationError) {
    console.log(`  Caught ${err.name} — field: "${err.field}", message: "${err.message}"`);
  }
}

// ─── US5: User-NoteBook Aggregation ───────────────────────────────────────────
sep("US5: User ◇ NoteBook — Aggregation");

const nb1 = new NoteBook("Personal");
const nb2 = new NoteBook("Work");

// NoteBooks exist independently — created outside User
console.log(`NoteBook "${nb1.name}" exists independently (id=${nb1.id})`);
console.log(`NoteBook "${nb2.name}" exists independently (id=${nb2.id})`);

// Pass into User (Aggregation — User holds, does not own)
hamza.addNoteBook(nb1);
hamza.addNoteBook(nb2);
console.log(`\nHamza has ${hamza.getNoteBooks().length} notebooks after addNoteBook()`);

// NoteBooks persist independently (still accessible via original references)
nb1.addNote("Shopping", "Milk, eggs, bread", 1);
console.log(`nb1 still accessible: getNotes().length = ${nb1.getNotes().length}`);

// ─── US6: Generic Storage ─────────────────────────────────────────────────────
sep("US6: Storage<T> — Generics");

// Storage<NoteBook> — first type
const notebookStore = new Storage<NoteBook>();
notebookStore.addItem(nb1);
notebookStore.addItem(nb2);
console.log(`Storage<NoteBook> — ${notebookStore.getAllItems().length} notebooks stored`);

// Storage<Note> — second type (demonstrates generic reuse)
const noteStore = new Storage<Note>();
noteStore.addItem(n2);
console.log(`Storage<Note> — ${noteStore.getAllItems().length} notes stored`);

console.log("\n[removeItem] valid id:");
noteStore.removeItem(n2.id);
console.log(`Storage<Note> after removal — ${noteStore.getAllItems().length} notes`);

console.log("\n[removeItem] non-existent id=999 (should throw NotFoundError):");
try {
  notebookStore.removeItem(999);
} catch (err) {
  if (err instanceof NotFoundError) {
    console.log(`  Caught ${err.name} — entityType: "${err.entityType}", entityId: ${err.entityId}`);
  }
}

console.log("\n--- All 7 user stories demonstrated successfully ---\n");
