export const REFRESH_TOKEN_REPOSITORY = Symbol("REFRESH_TOKEN_REPOSITORY");

export type RefreshTokenRecord = {
  id: string;
  userId: string;
};

/**
 * Stores refresh tokens for rotation/revocation. Implementations are
 * responsible for hashing the raw token before persistence; callers only ever
 * pass the opaque token string.
 */
export interface RefreshTokenRepository {
  save(input: { userId: string; token: string; expiresAt: Date }): Promise<void>;
  /** Returns the matching active (not revoked, not expired) token, if any. */
  findActiveByToken(token: string): Promise<RefreshTokenRecord | null>;
  revoke(id: string): Promise<void>;
}
