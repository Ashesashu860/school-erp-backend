import { UserRole } from "@/modules/user/domain/user.entity";

export const TOKEN_SERVICE = Symbol("TOKEN_SERVICE");

export type AccessTokenPayload = {
  sub: string;
  schoolId: string;
  role: UserRole;
};

export type IssuedRefreshToken = {
  token: string;
  expiresAt: Date;
};

export interface TokenService {
  issueAccessToken(payload: AccessTokenPayload): Promise<string>;
  issueRefreshToken(userId: string): Promise<IssuedRefreshToken>;
  /** Verifies signature + expiry and returns the owning user id. */
  verifyRefreshToken(token: string): Promise<{ userId: string }>;
}
