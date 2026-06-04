import { AppError } from "./AppError";

export class ValidationError extends AppError {
  name = "ValidationError";
  field: string;

  constructor(field: string, message: string) {
    super(message);
    this.field = field;
  }
}
