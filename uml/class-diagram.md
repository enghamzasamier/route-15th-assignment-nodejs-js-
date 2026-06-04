# UML Class Diagram — Simple Notes Management System

```mermaid
classDiagram
    class AppError {
        <<abstract>>
        +message: string
        +name: string*
        +constructor(message: string)
    }

    class ValidationError {
        +name: string
        +field: string
        +constructor(field: string, message: string)
    }

    class NotFoundError {
        +name: string
        +entityType: string
        +entityId: number
        +constructor(entityType: string, entityId: number)
    }

    class User {
        -nextId: number$
        #id: number
        #name: string
        #email: string
        -password: string
        #phone: string
        #age: number
        -notebooks: NoteBook[]
        +constructor(name, email, password, phone, age)
        +displayInfo() void
        +addNoteBook(notebook: NoteBook) void
        +getNoteBooks() NoteBook[]
    }

    class Admin {
        +constructor(name, email, password, phone, age)
        +manageNotes() void
    }

    class Note {
        -nextId: number$
        +id: number
        +title: string
        +content: string
        +userId: number
        +constructor(title, content, userId)
        +preview() void
    }

    class NoteBook {
        -nextId: number$
        +id: number
        +name: string
        -notes: Note[]
        +constructor(name: string)
        +addNote(title, content, userId) Note
        +removeNote(noteId: number) void
        +getNotes() Note[]
    }

    class Storage~T~ {
        -items: T[]
        +constructor()
        +addItem(item: T) void
        +removeItem(id: number) void
        +getAllItems() T[]
    }

    %% Inheritance
    AppError <|-- ValidationError : extends
    AppError <|-- NotFoundError : extends
    User <|-- Admin : extends

    %% Aggregation: User holds NoteBooks (independent lifecycle)
    User o-- NoteBook : aggregates 0..*

    %% Composition: NoteBook owns Notes (dependent lifecycle)
    NoteBook *-- Note : composes 0..*

    %% Association: Note references User by userId
    Note --> User : references (userId)
```

## Relationship Legend

| Symbol | Relationship | Between | Semantics |
|--------|-------------|---------|-----------|
| `<\|--` | Inheritance | Admin → User | Admin extends User; `<\|--` = hollow triangle |
| `o--` | Aggregation | User ◇ NoteBook | User holds NoteBooks passed in; NoteBooks exist independently |
| `*--` | Composition | NoteBook ◆ Note | NoteBook creates Notes internally; Notes destroyed with NoteBook |
| `-->` | Association | Note → User | Note references User via `userId`; no lifecycle control |

## Access Modifier Key

| Symbol | Meaning |
|--------|---------|
| `+` | public |
| `-` | private |
| `#` | protected |
| `$` | static |
| `*` | abstract |
