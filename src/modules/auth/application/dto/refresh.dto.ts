import { ApiProperty } from "@nestjs/swagger";
import { IsString, MinLength } from "class-validator";

export class RefreshDto {
  @ApiProperty({ description: "A valid refresh token" })
  @IsString()
  @MinLength(1, { message: "Refresh token is required" })
  refreshToken!: string;
}
