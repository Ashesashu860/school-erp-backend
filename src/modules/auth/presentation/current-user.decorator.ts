import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { Request } from "express";

import { AuthenticatedUser } from "../infrastructure/jwt.strategy";

/** Reads the authenticated user attached to the request by the JWT strategy. */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthenticatedUser => {
    const request = ctx.switchToHttp().getRequest<Request & { user: AuthenticatedUser }>();
    return request.user;
  },
);
