export type SchoolStatus = "PENDING" | "ACTIVE" | "SUSPENDED";

/** Data required to persist a brand-new school (id + timestamps assigned by the store). */
export type NewSchool = {
  name: string;
  institutionType: string;
  educationBoard: string;
  affiliationKey: string | null;
  officialEmail: string;
  primaryPhone: string;
  status: SchoolStatus;
};

/** Input gathered from the onboarding form, before domain rules are applied. */
export type SchoolRegistration = Omit<NewSchool, "status">;

/**
 * School aggregate. Framework-agnostic: holds the school's invariants and the
 * rules for turning a registration into a persistable record.
 */
export class School {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly institutionType: string,
    public readonly educationBoard: string,
    public readonly affiliationKey: string | null,
    public readonly officialEmail: string,
    public readonly primaryPhone: string,
    public readonly status: SchoolStatus,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  /** A freshly onboarded school always starts life as PENDING until activated. */
  static draft(registration: SchoolRegistration): NewSchool {
    return { ...registration, status: "PENDING" };
  }
}
