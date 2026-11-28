import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  IsNumber,
  IsPositive,
  Min,
} from 'class-validator';

export class CreateFuncionDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idSala: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idPelicula: number;

  @ApiProperty({ example: '2026-12-01T19:30:00.000Z' })
  @IsDateString()
  fechaHora: string;

  @ApiProperty({ example: 10.5, minimum: 0 })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  precio: number;
}
