import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service.js';

@ApiTags('Inicio')
@Controller()
export class AppController {
  constructor(private readonly servicio: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Comprobar el estado de la API' })
  @ApiResponse({ status: 200, description: 'API disponible.' })
  estado(): string {
    return this.servicio.estado();
  }
}
