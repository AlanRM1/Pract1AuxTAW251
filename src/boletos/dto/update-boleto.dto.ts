import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsPositive, Min } from 'class-validator';
import { CreateBoletoDto } from './create-boleto.dto.js';

export class UpdateBoletoDto extends PartialType(CreateBoletoDto) {
  @ApiPropertyOptional({ required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  idFuncion?: number;

  @ApiPropertyOptional({ required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  idCliente?: number;

  @ApiPropertyOptional({ example: 10.5, minimum: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  precioPagado?: number;
}
