import { User } from "./User";

export class Admin extends User {
  constructor(
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(name, email, password, phone, age);
  }

  public manageNotes(): void {
    console.log("Admin is managing notes");
  }
}
