import { Module } from "@nestjs/common";

import { OnboardSchoolUseCase } from "./application/onboard-school.use-case";
import { SCHOOL_REPOSITORY } from "./domain/school.repository";
import { PrismaSchoolRepository } from "./infrastructure/prisma-school.repository";
import { OnboardingController } from "./presentation/onboarding.controller";

@Module({
  controllers: [OnboardingController],
  providers: [
    OnboardSchoolUseCase,
    { provide: SCHOOL_REPOSITORY, useClass: PrismaSchoolRepository },
  ],
})
export class SchoolModule {}
