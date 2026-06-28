import { randomUUID } from "node:crypto";

import { Injectable } from "@nestjs/common";
import { JwtService, JwtSignOptions } from "@nestjs/jwt";

import { AppConfigService } from "@/shared/config/app-config.service";

import { AccessTokenPayload, IssuedRefreshToken, TokenService } from "../domain/token.service";

type RefreshPayload = { sub: string; jti: string; exp: number };

@Injectable()
export class JwtTokenService implements TokenService {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: AppConfigService,
  ) {}

  issueAccessToken(payload: AccessTokenPayload): Promise<string> {
    const options: JwtSignOptions = {
      secret: this.config.jwtAccessSecret,
      expiresIn: this.config.jwtAccessTtl as JwtSignOptions["expiresIn"],
    };
    return this.jwt.signAsync(payload, options);
  }

  async issueRefreshToken(userId: string): Promise<IssuedRefreshToken> {
    const options: JwtSignOptions = {
      secret: this.config.jwtRefreshSecret,
      expiresIn: this.config.jwtRefreshTtl as JwtSignOptions["expiresIn"],
    };
    const token = await this.jwt.signAsync({ sub: userId, jti: randomUUID() }, options);

    const decoded = this.jwt.decode<RefreshPayload>(token);
    return { token, expiresAt: new Date(decoded.exp * 1000) };
  }

  async verifyRefreshToken(token: string): Promise<{ userId: string }> {
    const payload = await this.jwt.verifyAsync<RefreshPayload>(token, {
      secret: this.config.jwtRefreshSecret,
    });
    return { userId: payload.sub };
  }
}
