import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsOptional, IsString, MinLength } from "class-validator";

/**
 * Request body for school onboarding. Field names mirror the web onboarding
 * form (`schoolName`, `institutionType`, ...).
 */
export class OnboardSchoolDto {
  @ApiProperty({ example: "Oakridge International Academy" })
  @IsString()
  @MinLength(1, { message: "School name is required" })
  schoolName!: string;

  @ApiProperty({ example: "K-12 School" })
  @IsString()
  @MinLength(1, { message: "Institution type is required" })
  institutionType!: string;

  @ApiProperty({ example: "CBSE" })
  @IsString()
  @MinLength(1, { message: "Education board is required" })
  educationBoard!: string;

  @ApiPropertyOptional({ example: "CBSE/AFF/213001" })
  @IsOptional()
  @IsString()
  affiliationKey?: string;

  @ApiProperty({ example: "admin@oakridge.edu" })
  @IsEmail({}, { message: "Enter a valid email" })
  officialEmail!: string;

  @ApiProperty({ example: "+919876543210" })
  @IsString()
  @MinLength(7, { message: "Enter a valid phone number" })
  primaryPhone!: string;
}
