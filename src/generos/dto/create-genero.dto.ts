import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class CreateGeneroDto {
  @ApiProperty({ example: 'Ciencia ficción' })
  @IsString()
  @MinLength(1)
  @MaxLength(80)
  nombre: string;

  @ApiProperty({ example: 'Historias de ciencia y tecnología.' })
  @IsString()
  @MinLength(1)
  descripcion: string;
}
