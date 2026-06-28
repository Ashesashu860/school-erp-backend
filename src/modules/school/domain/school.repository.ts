import { NewSchool, School } from "./school.entity";

/** DI token for the school repository contract. */
export const SCHOOL_REPOSITORY = Symbol("SCHOOL_REPOSITORY");

/**
 * Contract the domain depends on. The infrastructure layer provides the
 * Prisma-backed implementation; use-cases never touch Prisma directly.
 */
export interface SchoolRepository {
  create(data: NewSchool): Promise<School>;
  findByOfficialEmail(officialEmail: string): Promise<School | null>;
}
