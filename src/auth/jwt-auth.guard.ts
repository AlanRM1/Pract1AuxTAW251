import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const solicitud = context.switchToHttp().getRequest<Request>();
    const [esquema, token] = solicitud.headers.authorization?.split(' ') ?? [];
    if (esquema !== 'Bearer' || !token)
      throw new UnauthorizedException('Se requiere un token Bearer válido');
    try {
      await this.jwt.verifyAsync(token);
      return true;
    } catch {
      throw new UnauthorizedException('El token enviado no es válido');
    }
  }
}
