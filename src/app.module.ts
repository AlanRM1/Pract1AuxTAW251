import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module.js';
import { BoletosModule } from './boletos/boletos.module.js';
import { ClientesModule } from './clientes/clientes.module.js';
import { FuncionesModule } from './funciones/funciones.module.js';
import { GenerosModule } from './generos/generos.module.js';
import { PeliculasModule } from './peliculas/peliculas.module.js';
import { SalasModule } from './salas/salas.module.js';
import { Usuario } from './auth/usuario.entity.js';
import { Boleto } from './boletos/boleto.entity.js';
import { Cliente } from './clientes/cliente.entity.js';
import { Funcion } from './funciones/funcion.entity.js';
import { Genero } from './generos/genero.entity.js';
import { Pelicula } from './peliculas/pelicula.entity.js';
import { Sala } from './salas/sala.entity.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql' as const,
        host: config.getOrThrow<string>('DB_HOST'),
        port: config.get<number>('DB_PORT', 3306),
        username: config.getOrThrow<string>('DB_USER'),
        password: config.get<string>('DB_PASSWORD', ''),
        database: config.getOrThrow<string>('DB_NAME'),
        entities: [Sala, Pelicula, Genero, Funcion, Cliente, Boleto, Usuario],
        synchronize: config.get<string>('DB_SYNCHRONIZE', 'true') === 'true',
        timezone: 'Z',
      }),
    }),
    SalasModule,
    GenerosModule,
    PeliculasModule,
    FuncionesModule,
    ClientesModule,
    BoletosModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
