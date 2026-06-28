import { createHash } from "node:crypto";

import { Injectable } from "@nestjs/common";

import { PrismaService } from "@/shared/prisma/prisma.service";

import { RefreshTokenRecord, RefreshTokenRepository } from "../domain/refresh-token.repository";

@Injectable()
export class PrismaRefreshTokenRepository implements RefreshTokenRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(input: { userId: string; token: string; expiresAt: Date }): Promise<void> {
    await this.prisma.refreshToken.create({
      data: {
        userId: input.userId,
        tokenHash: PrismaRefreshTokenRepository.hash(input.token),
        expiresAt: input.expiresAt,
      },
    });
  }

  async findActiveByToken(token: string): Promise<RefreshTokenRecord | null> {
    return this.prisma.refreshToken.findFirst({
      where: {
        tokenHash: PrismaRefreshTokenRepository.hash(token),
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      select: { id: true, userId: true },
    });
  }

  async revoke(id: string): Promise<void> {
    await this.prisma.refreshToken.update({
      where: { id },
      data: { revokedAt: new Date() },
    });
  }

  /**
   * Refresh tokens are long, high-entropy strings, so a fast SHA-256 digest is
   * the right choice (bcrypt would silently truncate at 72 bytes, making every
   * token for a given user collide on its shared prefix).
   */
  private static hash(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }
}
