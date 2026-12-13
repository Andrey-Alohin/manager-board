export const PG_ERROR = {
  uniqueViolation: "23505",
  foreignKeyViolation: "23503",
} as const;

export type DbError = { code?: string; message: string };

export function isUniqueViolation(error: DbError): boolean {
  return error.code === PG_ERROR.uniqueViolation;
}

export function isForeignKeyViolation(error: DbError): boolean {
  return error.code === PG_ERROR.foreignKeyViolation;
}
