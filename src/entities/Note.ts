export class Note {
  private static nextId: number = 1;

  public id: number;
  public title: string;
  public content: string;
  public userId: number;

  constructor(title: string, content: string, userId: number) {
    this.id = Note.nextId++;
    this.title = title;
    this.content = content;
    this.userId = userId;
  }

  public preview(): void {
    const truncated = this.content.length > 50;
    const excerpt = truncated
      ? this.content.substring(0, 50) + "..."
      : this.content;
    console.log(`[${this.title}] ${excerpt}`);
  }
}
