export type UserRole = "SUPER_ADMIN" | "ADMIN" | "TEACHER" | "PARENT" | "STUDENT";

/**
 * User aggregate. Belongs to exactly one school (tenant) via `schoolId`.
 * Carries the password hash so the auth layer can verify credentials, but the
 * hash is never exposed beyond the domain/application boundary.
 */
export class User {
  constructor(
    public readonly id: string,
    public readonly schoolId: string,
    public readonly name: string,
    public readonly email: string | null,
    public readonly phone: string | null,
    public readonly passwordHash: string,
    public readonly role: UserRole,
  ) {}
}
