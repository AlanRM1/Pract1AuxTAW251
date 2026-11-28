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
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';
import { BoletosService } from './boletos.service.js';

@ApiTags('Boletos')
@Controller('boletos')
export class BoletosController {
  constructor(private readonly servicio: BoletosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar boletos con función y cliente' })
  @ApiResponse({ status: 200, description: 'Boletos registrados.' })
  listar() {
    return this.servicio.listar();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener boleto, función y cliente' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Boleto encontrado.' })
  @ApiResponse({ status: 404, description: 'Boleto inexistente.' })
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.servicio.buscar(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Vender un boleto' })
  @ApiResponse({ status: 201, description: 'Boleto vendido.' })
  @ApiResponse({ status: 400, description: 'Asiento inválido u ocupado.' })
  @ApiResponse({ status: 404, description: 'Función o cliente inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  crear(@Body() datos: CreateBoletoDto) {
    return this.servicio.crear(datos);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Actualizar un boleto y volver a validar el asiento',
  })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Boleto actualizado.' })
  @ApiResponse({ status: 400, description: 'Asiento inválido u ocupado.' })
  @ApiResponse({ status: 404, description: 'Boleto o referencia inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: UpdateBoletoDto,
  ) {
    return this.servicio.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Anular un boleto mediante borrado lógico' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Boleto anulado.' })
  @ApiResponse({ status: 404, description: 'Boleto inexistente.' })
  @ApiResponse({ status: 401, description: 'Token ausente o inválido.' })
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.servicio.eliminar(id);
  }
}
