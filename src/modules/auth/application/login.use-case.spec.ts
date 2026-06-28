import { UnauthorizedException } from "@nestjs/common";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { User } from "@/modules/user/domain/user.entity";
import { UserRepository } from "@/modules/user/domain/user.repository";

import { PasswordHasher } from "../domain/password-hasher";
import { RefreshTokenRepository } from "../domain/refresh-token.repository";
import { TokenService } from "../domain/token.service";
import { LoginUseCase } from "./login.use-case";

describe("LoginUseCase", () => {
  const demoUser = new User(
    "user-1",
    "school-1",
    "Demo Admin",
    "admin@demoschool.edu",
    "+910000000000",
    "stored-hash",
    "ADMIN",
  );

  let users: UserRepository;
  let hasher: PasswordHasher;
  let tokens: TokenService;
  let refreshTokens: RefreshTokenRepository;
  let useCase: LoginUseCase;

  beforeEach(() => {
    users = {
      findByIdentifier: vi.fn().mockResolvedValue(demoUser),
      findById: vi.fn(),
    };
    hasher = {
      hash: vi.fn().mockResolvedValue("ignored"),
      compare: vi.fn().mockResolvedValue(true),
    };
    tokens = {
      issueAccessToken: vi.fn().mockResolvedValue("access-token"),
      issueRefreshToken: vi
        .fn()
        .mockResolvedValue({ token: "refresh-token", expiresAt: new Date("2099-01-01") }),
      verifyRefreshToken: vi.fn(),
    };
    refreshTokens = {
      save: vi.fn().mockResolvedValue(undefined),
      findActiveByToken: vi.fn(),
      revoke: vi.fn(),
    };
    useCase = new LoginUseCase(users, hasher, tokens, refreshTokens);
  });

  it("issues tokens and persists a hashed refresh token on valid credentials", async () => {
    const result = await useCase.execute({
      identifier: "admin@demoschool.edu",
      password: "Admin@123",
    });

    expect(result.accessToken).toBe("access-token");
    expect(result.refreshToken).toBe("refresh-token");
    expect(result.user).toBe(demoUser);
    expect(tokens.issueAccessToken).toHaveBeenCalledWith({
      sub: "user-1",
      schoolId: "school-1",
      role: "ADMIN",
    });
    expect(refreshTokens.save).toHaveBeenCalledWith({
      userId: "user-1",
      token: "refresh-token",
      expiresAt: new Date("2099-01-01"),
    });
  });

  it("rejects an unknown identifier", async () => {
    (users.findByIdentifier as ReturnType<typeof vi.fn>).mockResolvedValue(null);

    await expect(
      useCase.execute({ identifier: "nobody@nowhere.com", password: "x" }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
    expect(refreshTokens.save).not.toHaveBeenCalled();
  });

  it("rejects an incorrect password", async () => {
    (hasher.compare as ReturnType<typeof vi.fn>).mockResolvedValue(false);

    await expect(
      useCase.execute({ identifier: "admin@demoschool.edu", password: "wrong" }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
    expect(tokens.issueAccessToken).not.toHaveBeenCalled();
  });
});
