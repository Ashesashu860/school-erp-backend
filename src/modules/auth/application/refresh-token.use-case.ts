import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";

import { USER_REPOSITORY, UserRepository } from "@/modules/user/domain/user.repository";

import {
  REFRESH_TOKEN_REPOSITORY,
  RefreshTokenRepository,
} from "../domain/refresh-token.repository";
import { TOKEN_SERVICE, TokenService } from "../domain/token.service";

export type RefreshResult = {
  accessToken: string;
  refreshToken: string;
};

/**
 * Rotates a refresh token: validates the presented token, revokes it, and
 * issues a fresh access + refresh pair. Refresh tokens are single-use.
 */
@Injectable()
export class RefreshTokenUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(TOKEN_SERVICE) private readonly tokens: TokenService,
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
  ) {}

  async execute(presentedToken: string): Promise<RefreshResult> {
    const invalidToken = new UnauthorizedException("Invalid or expired refresh token.");

    let userId: string;
    try {
      ({ userId } = await this.tokens.verifyRefreshToken(presentedToken));
    } catch {
      throw invalidToken;
    }

    const stored = await this.refreshTokens.findActiveByToken(presentedToken);
    if (!stored || stored.userId !== userId) {
      throw invalidToken;
    }

    const user = await this.users.findById(userId);
    if (!user) {
      throw invalidToken;
    }

    await this.refreshTokens.revoke(stored.id);

    const accessToken = await this.tokens.issueAccessToken({
      sub: user.id,
      schoolId: user.schoolId,
      role: user.role,
    });
    const refresh = await this.tokens.issueRefreshToken(user.id);
    await this.refreshTokens.save({
      userId: user.id,
      token: refresh.token,
      expiresAt: refresh.expiresAt,
    });

    return { accessToken, refreshToken: refresh.token };
  }
}
