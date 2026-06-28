import { ConflictException, Inject, Injectable } from "@nestjs/common";

import { School, SchoolRegistration } from "../domain/school.entity";
import { SCHOOL_REPOSITORY, SchoolRepository } from "../domain/school.repository";

/**
 * Onboards a new school (tenant). Enforces that an official email is not reused
 * across schools, then persists the school in its initial PENDING state.
 */
@Injectable()
export class OnboardSchoolUseCase {
  constructor(@Inject(SCHOOL_REPOSITORY) private readonly schools: SchoolRepository) {}

  async execute(registration: SchoolRegistration): Promise<School> {
    const existing = await this.schools.findByOfficialEmail(registration.officialEmail);
    if (existing) {
      throw new ConflictException("A school with this official email already exists.");
    }

    return this.schools.create(School.draft(registration));
  }
}
