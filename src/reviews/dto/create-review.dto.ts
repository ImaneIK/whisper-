import {
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateReviewDto {
  @IsString()
  companyId!: string;

  @IsString()
  anonId!: string;

  @IsString()
  @MinLength(5)
  @MaxLength(120)
  title!: string;

  @IsString()
  @MinLength(10)
  @MaxLength(800)
  pros!: string;

  @IsString()
  @MinLength(10)
  @MaxLength(800)
  cons!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  advice?: string;

  @IsInt()
  @Min(1)
  @Max(5)
  rating!: number;

  @IsInt()
  @Min(1)
  @Max(5)
  workLife!: number;

  @IsInt()
  @Min(1)
  @Max(5)
  salary!: number;

  @IsInt()
  @Min(1)
  @Max(5)
  management!: number;
}