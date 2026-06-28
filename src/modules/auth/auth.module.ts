import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";

import { UserModule } from "@/modules/user/user.module";

import { LoginUseCase } from "./application/login.use-case";
import { RefreshTokenUseCase } from "./application/refresh-token.use-case";
import { PASSWORD_HASHER } from "./domain/password-hasher";
import { REFRESH_TOKEN_REPOSITORY } from "./domain/refresh-token.repository";
import { TOKEN_SERVICE } from "./domain/token.service";
import { BcryptPasswordHasher } from "./infrastructure/bcrypt-password.hasher";
import { JwtStrategy } from "./infrastructure/jwt.strategy";
import { JwtTokenService } from "./infrastructure/jwt-token.service";
import { PrismaRefreshTokenRepository } from "./infrastructure/prisma-refresh-token.repository";
import { AuthController } from "./presentation/auth.controller";

@Module({
  imports: [UserModule, PassportModule, JwtModule.register({})],
  controllers: [AuthController],
  providers: [
    LoginUseCase,
    RefreshTokenUseCase,
    JwtStrategy,
    { provide: PASSWORD_HASHER, useClass: BcryptPasswordHasher },
    { provide: TOKEN_SERVICE, useClass: JwtTokenService },
    { provide: REFRESH_TOKEN_REPOSITORY, useClass: PrismaRefreshTokenRepository },
  ],
})
export class AuthModule {}
