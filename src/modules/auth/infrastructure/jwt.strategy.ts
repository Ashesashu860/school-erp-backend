import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

import { AppConfigService } from "@/shared/config/app-config.service";
import { UserRole } from "@/modules/user/domain/user.entity";

export type AuthenticatedUser = {
  userId: string;
  schoolId: string;
  role: UserRole;
};

type AccessTokenClaims = {
  sub: string;
  schoolId: string;
  role: UserRole;
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: AppConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.jwtAccessSecret,
    });
  }

  validate(payload: AccessTokenClaims): AuthenticatedUser {
    return { userId: payload.sub, schoolId: payload.schoolId, role: payload.role };
  }
}
