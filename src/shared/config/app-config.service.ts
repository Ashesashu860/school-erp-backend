import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

type NodeEnv = "development" | "test" | "production";

/**
 * Typed wrapper over ConfigService so the rest of the app reads validated,
 * strongly-typed configuration instead of raw `process.env` strings.
 */
@Injectable()
export class AppConfigService {
  constructor(private readonly config: ConfigService) {}

  get nodeEnv(): NodeEnv {
    return this.config.getOrThrow<NodeEnv>("NODE_ENV");
  }

  get isProduction(): boolean {
    return this.nodeEnv === "production";
  }

  get port(): number {
    return this.config.getOrThrow<number>("PORT");
  }

  get corsOrigins(): string[] {
    return this.config
      .getOrThrow<string>("CORS_ORIGINS")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean);
  }

  get jwtAccessSecret(): string {
    return this.config.getOrThrow<string>("JWT_ACCESS_SECRET");
  }

  get jwtAccessTtl(): string {
    return this.config.getOrThrow<string>("JWT_ACCESS_TTL");
  }

  get jwtRefreshSecret(): string {
    return this.config.getOrThrow<string>("JWT_REFRESH_SECRET");
  }

  get jwtRefreshTtl(): string {
    return this.config.getOrThrow<string>("JWT_REFRESH_TTL");
  }
}
