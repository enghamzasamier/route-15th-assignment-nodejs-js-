import { NotFoundError } from "../exceptions/NotFoundError";

export class Storage<T extends { id: number }> {
  private items: T[];

  constructor() {
    this.items = [];
  }

  public addItem(item: T): void {
    this.items.push(item);
  }

  public removeItem(id: number): void {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundError("Item", id);
    }
    this.items.splice(index, 1);
  }

  public getAllItems(): T[] {
    return this.items;
  }
}
