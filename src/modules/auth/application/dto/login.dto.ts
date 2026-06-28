import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsOptional, IsString, MinLength } from "class-validator";

export class LoginDto {
  @ApiProperty({ description: "Email or mobile number", example: "admin@demoschool.edu" })
  @IsString()
  @MinLength(1, { message: "Email or mobile number is required" })
  identifier!: string;

  @ApiProperty({ example: "Admin@123" })
  @IsString()
  @MinLength(1, { message: "Password is required" })
  password!: string;

  @ApiPropertyOptional({ description: "Remember this device", default: false })
  @IsOptional()
  @IsBoolean()
  remember?: boolean;
}
