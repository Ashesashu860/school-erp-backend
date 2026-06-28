import { Injectable } from "@nestjs/common";
import { User as PrismaUser } from "@prisma/client";

import { PrismaService } from "@/shared/prisma/prisma.service";

import { User, UserRole } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByIdentifier(identifier: string): Promise<User | null> {
    const row = await this.prisma.user.findFirst({
      where: { OR: [{ email: identifier }, { phone: identifier }] },
    });
    return row ? PrismaUserRepository.toDomain(row) : null;
  }

  async findById(id: string): Promise<User | null> {
    const row = await this.prisma.user.findUnique({ where: { id } });
    return row ? PrismaUserRepository.toDomain(row) : null;
  }

  private static toDomain(row: PrismaUser): User {
    return new User(
      row.id,
      row.schoolId,
      row.name,
      row.email,
      row.phone,
      row.passwordHash,
      row.role as UserRole,
    );
  }
}
