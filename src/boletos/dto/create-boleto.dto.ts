import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsPositive, Min } from 'class-validator';

export class CreateBoletoDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idFuncion: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idCliente: number;

  @ApiProperty({ example: 8, minimum: 1 })
  @IsInt()
  @Min(1)
  numeroAsiento: number;

  @ApiPropertyOptional({ example: 10.5, minimum: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  precioPagado?: number;
}
