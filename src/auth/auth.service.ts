import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { compare, hash } from 'bcryptjs';
import { Repository } from 'typeorm';
import { RegistroDto } from './dto/registro.dto.js';
import { Usuario } from './usuario.entity.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario) private readonly usuarios: Repository<Usuario>,
    private readonly jwt: JwtService,
  ) {}

  async registrar(datos: RegistroDto) {
    const existente = await this.usuarios.findOne({
      where: [{ username: datos.username }, { email: datos.email }],
    });
    if (existente)
      throw new ConflictException('El usuario o correo ya está registrado');

    const usuario = await this.usuarios.save(
      this.usuarios.create({
        username: datos.username,
        email: datos.email,
        password: await hash(datos.password, 12),
      }),
    );
    return {
      idUsuario: usuario.idUsuario,
      username: usuario.username,
      email: usuario.email,
    };
  }

  async iniciarSesion(email: string, password: string) {
    const usuario = await this.usuarios.findOneBy({ email });
    if (!usuario || !(await compare(password, usuario.password)))
      throw new UnauthorizedException('Correo o contraseña incorrectos');

    return {
      access_token: await this.jwt.signAsync({
        sub: usuario.idUsuario,
        username: usuario.username,
      }),
    };
  }
}
