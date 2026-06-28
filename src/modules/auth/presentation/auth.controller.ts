import { Body, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiOkResponse, ApiTags, ApiUnauthorizedResponse } from "@nestjs/swagger";

import {
  AuthResponse,
  AuthUserResponse,
  TokenPairResponse,
} from "../application/dto/auth.response";
import { LoginDto } from "../application/dto/login.dto";
import { RefreshDto } from "../application/dto/refresh.dto";
import { LoginUseCase } from "../application/login.use-case";
import { RefreshTokenUseCase } from "../application/refresh-token.use-case";
import { AuthenticatedUser } from "../infrastructure/jwt.strategy";
import { CurrentUser } from "./current-user.decorator";
import { JwtAuthGuard } from "./guards/jwt-auth.guard";

@ApiTags("auth")
@Controller("auth")
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
  ) {}

  @Post("login")
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: AuthResponse, description: "Authenticated; returns tokens and user." })
  @ApiUnauthorizedResponse({ description: "Invalid credentials." })
  async login(@Body() dto: LoginDto): Promise<AuthResponse> {
    const result = await this.loginUseCase.execute({
      identifier: dto.identifier,
      password: dto.password,
    });

    return {
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      user: AuthUserResponse.fromDomain(result.user),
    };
  }

  @Post("refresh")
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: TokenPairResponse, description: "Rotated token pair." })
  @ApiUnauthorizedResponse({ description: "Invalid or expired refresh token." })
  async refresh(@Body() dto: RefreshDto): Promise<TokenPairResponse> {
    return this.refreshTokenUseCase.execute(dto.refreshToken);
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOkResponse({ description: "The currently authenticated user (from the access token)." })
  @ApiUnauthorizedResponse({ description: "Missing or invalid access token." })
  me(@CurrentUser() user: AuthenticatedUser): AuthenticatedUser {
    return user;
  }
}
