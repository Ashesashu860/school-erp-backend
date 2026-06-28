import { ApiProperty } from "@nestjs/swagger";

import { User, UserRole } from "@/modules/user/domain/user.entity";

export class AuthUserResponse {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty({ enum: ["SUPER_ADMIN", "ADMIN", "TEACHER", "PARENT", "STUDENT"] })
  role!: UserRole;

  @ApiProperty()
  schoolId!: string;

  static fromDomain(user: User): AuthUserResponse {
    return { id: user.id, name: user.name, role: user.role, schoolId: user.schoolId };
  }
}

export class AuthResponse {
  @ApiProperty()
  accessToken!: string;

  @ApiProperty()
  refreshToken!: string;

  @ApiProperty({ type: AuthUserResponse })
  user!: AuthUserResponse;
}

export class TokenPairResponse {
  @ApiProperty()
  accessToken!: string;

  @ApiProperty()
  refreshToken!: string;
}
