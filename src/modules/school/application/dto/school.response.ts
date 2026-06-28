import { ApiProperty } from "@nestjs/swagger";

import { School, SchoolStatus } from "../../domain/school.entity";

export class SchoolResponse {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty()
  institutionType!: string;

  @ApiProperty()
  educationBoard!: string;

  @ApiProperty({ nullable: true, type: String })
  affiliationKey!: string | null;

  @ApiProperty()
  officialEmail!: string;

  @ApiProperty()
  primaryPhone!: string;

  @ApiProperty({ enum: ["PENDING", "ACTIVE", "SUSPENDED"] })
  status!: SchoolStatus;

  @ApiProperty()
  createdAt!: string;

  static fromDomain(school: School): SchoolResponse {
    return {
      id: school.id,
      name: school.name,
      institutionType: school.institutionType,
      educationBoard: school.educationBoard,
      affiliationKey: school.affiliationKey,
      officialEmail: school.officialEmail,
      primaryPhone: school.primaryPhone,
      status: school.status,
      createdAt: school.createdAt.toISOString(),
    };
  }
}
