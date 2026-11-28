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
import { CreateGeneroDto } from './dto/create-genero.dto.js';
import { UpdateGeneroDto } from './dto/update-genero.dto.js';
import { GenerosService } from './generos.service.js';

@ApiTags('Géneros')
@Controller('generos')
export class GenerosController {
  constructor(private readonly servicio: GenerosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los géneros' })
  @ApiResponse({ status: 200, description: 'Géneros registrados.' })
  listar() {
    return this.servicio.listar();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un género y sus películas' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Género encontrado.' })
  @ApiResponse({ status: 404, description: 'Género inexistente.' })
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.servicio.buscar(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear un género' })
  @ApiResponse({ status: 201, description: 'Género creado.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  crear(@Body() datos: CreateGeneroDto) {
    return this.servicio.crear(datos);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar un género' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Género actualizado.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Género inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: UpdateGeneroDto,
  ) {
    return this.servicio.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar lógicamente un género' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Género eliminado.' })
  @ApiResponse({ status: 404, description: 'Género inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.servicio.eliminar(id);
  }
}
