import { Injectable } from "@nestjs/common";
import { School as PrismaSchool } from "@prisma/client";

import { PrismaService } from "@/shared/prisma/prisma.service";

import { NewSchool, School } from "../domain/school.entity";
import { SchoolRepository } from "../domain/school.repository";

@Injectable()
export class PrismaSchoolRepository implements SchoolRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: NewSchool): Promise<School> {
    const row = await this.prisma.school.create({ data });
    return PrismaSchoolRepository.toDomain(row);
  }

  async findByOfficialEmail(officialEmail: string): Promise<School | null> {
    const row = await this.prisma.school.findFirst({ where: { officialEmail } });
    return row ? PrismaSchoolRepository.toDomain(row) : null;
  }

  private static toDomain(row: PrismaSchool): School {
    return new School(
      row.id,
      row.name,
      row.institutionType,
      row.educationBoard,
      row.affiliationKey,
      row.officialEmail,
      row.primaryPhone,
      row.status,
      row.createdAt,
      row.updatedAt,
    );
  }
}
