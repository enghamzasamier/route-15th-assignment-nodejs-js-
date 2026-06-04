import { AppError } from "./AppError";

export class NotFoundError extends AppError {
  name = "NotFoundError";
  entityType: string;
  entityId: number;

  constructor(entityType: string, entityId: number) {
    super(`${entityType} with id ${entityId} not found`);
    this.entityType = entityType;
    this.entityId = entityId;
  }
}
