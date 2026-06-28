import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { ApiConflictResponse, ApiCreatedResponse, ApiTags } from "@nestjs/swagger";

import { OnboardSchoolDto } from "../application/dto/onboard-school.dto";
import { SchoolResponse } from "../application/dto/school.response";
import { OnboardSchoolUseCase } from "../application/onboard-school.use-case";

@ApiTags("onboarding")
@Controller("onboarding/schools")
export class OnboardingController {
  constructor(private readonly onboardSchool: OnboardSchoolUseCase) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({ type: SchoolResponse, description: "School onboarded successfully." })
  @ApiConflictResponse({ description: "A school with this official email already exists." })
  async create(@Body() dto: OnboardSchoolDto): Promise<SchoolResponse> {
    const school = await this.onboardSchool.execute({
      name: dto.schoolName,
      institutionType: dto.institutionType,
      educationBoard: dto.educationBoard,
      affiliationKey: dto.affiliationKey ?? null,
      officialEmail: dto.officialEmail,
      primaryPhone: dto.primaryPhone,
    });

    return SchoolResponse.fromDomain(school);
  }
}
