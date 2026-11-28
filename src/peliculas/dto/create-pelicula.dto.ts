import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreatePeliculaDto {
  @ApiProperty({ example: 'La aventura' })
  @IsString()
  @MinLength(1)
  @MaxLength(180)
  titulo: string;

  @ApiProperty({ example: 'Una historia emocionante.' })
  @IsString()
  @MinLength(1)
  sinopsis: string;

  @ApiProperty({ example: 115, minimum: 1 })
  @IsInt()
  @Min(1)
  duracionMin: number;

  @ApiProperty({ enum: ['ATP', '+13', '+18'] })
  @IsIn(['ATP', '+13', '+18'])
  clasificacion: string;

  @ApiPropertyOptional({ type: [Number], example: [1, 2] })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  idGeneros?: number[];
}
