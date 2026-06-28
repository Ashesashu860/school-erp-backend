import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";

import { USER_REPOSITORY, UserRepository } from "@/modules/user/domain/user.repository";
import { User } from "@/modules/user/domain/user.entity";

import { PASSWORD_HASHER, PasswordHasher } from "../domain/password-hasher";
import {
  REFRESH_TOKEN_REPOSITORY,
  RefreshTokenRepository,
} from "../domain/refresh-token.repository";
import { TOKEN_SERVICE, TokenService } from "../domain/token.service";

export type LoginCommand = {
  identifier: string;
  password: string;
};

export type LoginResult = {
  accessToken: string;
  refreshToken: string;
  user: User;
};

@Injectable()
export class LoginUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PASSWORD_HASHER) private readonly hasher: PasswordHasher,
    @Inject(TOKEN_SERVICE) private readonly tokens: TokenService,
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
  ) {}

  async execute(command: LoginCommand): Promise<LoginResult> {
    const invalidCredentials = new UnauthorizedException("Invalid email/mobile or password.");

    const user = await this.users.findByIdentifier(command.identifier);
    if (!user) {
      throw invalidCredentials;
    }

    const passwordMatches = await this.hasher.compare(command.password, user.passwordHash);
    if (!passwordMatches) {
      throw invalidCredentials;
    }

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

    return { accessToken, refreshToken: refresh.token, user };
  }
}
