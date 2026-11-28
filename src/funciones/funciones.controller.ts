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
import { CreateFuncionDto } from './dto/create-funcion.dto.js';
import { UpdateFuncionDto } from './dto/update-funcion.dto.js';
import { FuncionesService } from './funciones.service.js';

@ApiTags('Funciones')
@Controller('funciones')
export class FuncionesController {
  constructor(private readonly servicio: FuncionesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar funciones con sala y película' })
  @ApiResponse({ status: 200, description: 'Funciones registradas.' })
  listar() {
    return this.servicio.listar();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener función, sala, película y boletos' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Función encontrada.' })
  @ApiResponse({ status: 404, description: 'Función inexistente.' })
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.servicio.buscar(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Programar una función' })
  @ApiResponse({ status: 201, description: 'Función creada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Sala o película inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  crear(@Body() datos: CreateFuncionDto) {
    return this.servicio.crear(datos);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar una función' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Función actualizada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({
    status: 404,
    description: 'Función o referencia inexistente.',
  })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: UpdateFuncionDto,
  ) {
    return this.servicio.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar lógicamente una función' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Función eliminada.' })
  @ApiResponse({ status: 404, description: 'Función inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.servicio.eliminar(id);
  }
}
