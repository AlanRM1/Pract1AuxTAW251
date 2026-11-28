import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { IniciarSesionDto } from './dto/iniciar-sesion.dto.js';
import { RegistroDto } from './dto/registro.dto.js';

@ApiTags('Autenticación')
@Controller('auth')
export class AuthController {
  constructor(private readonly servicio: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Registrar personal del cine' })
  @ApiResponse({
    status: 201,
    description: 'Usuario creado; contraseña cifrada.',
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 409, description: 'Usuario o correo ya registrados.' })
  registrar(@Body() datos: RegistroDto) {
    return this.servicio.registrar(datos);
  }

  @Post('login')
  @ApiOperation({ summary: 'Iniciar sesión y obtener JWT' })
  @ApiResponse({ status: 201, description: 'Token de acceso.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 401, description: 'Credenciales incorrectas.' })
  iniciarSesion(@Body() datos: IniciarSesionDto) {
    return this.servicio.iniciarSesion(datos.email, datos.password);
  }
}
