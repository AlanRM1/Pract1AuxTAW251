import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AsignarGenerosDto } from './dto/asignar-generos.dto.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { PeliculasService } from './peliculas.service.js';

@ApiTags('Películas')
@Controller('peliculas')
export class PeliculasController {
  constructor(private readonly servicio: PeliculasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar películas con sus géneros' })
  @ApiResponse({ status: 200, description: 'Películas registradas.' })
  listar() {
    return this.servicio.listar();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener película, géneros y funciones' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Película encontrada.' })
  @ApiResponse({ status: 404, description: 'Película inexistente.' })
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.servicio.buscar(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear película y asignar géneros opcionales' })
  @ApiResponse({ status: 201, description: 'Película creada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Algún género no existe.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  crear(@Body() datos: CreatePeliculaDto) {
    return this.servicio.crear(datos);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar los datos de una película' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Película actualizada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Película inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: UpdatePeliculaDto,
  ) {
    return this.servicio.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar lógicamente una película' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Película eliminada.' })
  @ApiResponse({ status: 404, description: 'Película inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.servicio.eliminar(id);
  }

  @Post(':id/generos')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Asignar uno o más géneros a la película' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 201, description: 'Géneros asignados.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Película o género inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  asignarGeneros(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: AsignarGenerosDto,
  ) {
    return this.servicio.asignarGeneros(id, datos);
  }

  @Delete(':id/generos/:idGenero')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Quitar un género de la película' })
  @ApiParam({ name: 'id', type: Number })
  @ApiParam({ name: 'idGenero', type: Number })
  @ApiResponse({ status: 200, description: 'Género quitado de la película.' })
  @ApiResponse({ status: 404, description: 'Película o género inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  quitarGenero(
    @Param('id', ParseIntPipe) id: number,
    @Param('idGenero', ParseIntPipe) idGenero: number,
  ) {
    return this.servicio.quitarGenero(id, idGenero);
  }
}
