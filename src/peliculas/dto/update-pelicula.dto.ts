import { ApiHideProperty, PartialType } from '@nestjs/swagger';
import { IsEmpty } from 'class-validator';
import { CreatePeliculaDto } from './create-pelicula.dto.js';

export class UpdatePeliculaDto extends PartialType(CreatePeliculaDto) {
  @ApiHideProperty()
  @IsEmpty()
  idGeneros?: number[];
}
