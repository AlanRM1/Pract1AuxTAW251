import { BadRequestException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Cliente } from '../clientes/cliente.entity.js';
import { Funcion } from '../funciones/funcion.entity.js';
import { Boleto } from './boleto.entity.js';
import { BoletosService } from './boletos.service.js';

describe('BoletosService', () => {
  const funcion = {
    idFuncion: 7,
    precio: '12.50',
    sala: { capacidad: 2 },
  } as Funcion;
  const cliente = { idCliente: 3 } as Cliente;

  function preparar(asientoOcupado: boolean) {
    const consulta = {
      innerJoin: vi.fn().mockReturnThis(),
      where: vi.fn().mockReturnThis(),
      andWhere: vi.fn().mockReturnThis(),
      getOne: vi
        .fn()
        .mockResolvedValue(
          asientoOcupado ? ({ idBoleto: 20 } as Boleto) : null,
        ),
    };
    const boletos = {
      create: vi.fn((datos) => datos),
      save: vi.fn(async (datos) => datos),
      findOne: vi.fn().mockResolvedValue({
        idBoleto: 15,
        funcion: { idFuncion: 7 },
        cliente,
        numeroAsiento: 1,
        precioPagado: '12.50',
      }),
      createQueryBuilder: vi.fn(() => consulta),
    };
    const funciones = { findOne: vi.fn().mockResolvedValue(funcion) };
    const clientes = { findOneBy: vi.fn().mockResolvedValue(cliente) };
    const gestor = {
      getRepository: vi.fn((entidad: unknown) => {
        if (entidad === Funcion) return funciones;
        if (entidad === Cliente) return clientes;
        return boletos;
      }),
    };
    const fuenteDatos = {
      transaction: vi.fn((operacion) => operacion(gestor)),
    };
    const servicio = new BoletosService(
      {} as Repository<Boleto>,
      fuenteDatos as unknown as DataSource,
    );
    return { servicio, boletos, fuenteDatos, gestor };
  }

  it('rechaza asientos que superan la capacidad de la sala', async () => {
    const { servicio } = preparar(false);

    await expect(
      servicio.crear({
        idFuncion: 7,
        idCliente: 3,
        numeroAsiento: 3,
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rechaza un asiento ya vendido para la función', async () => {
    const { servicio } = preparar(true);

    await expect(
      servicio.crear({
        idFuncion: 7,
        idCliente: 3,
        numeroAsiento: 2,
      }),
    ).rejects.toThrow('El asiento 2 ya está ocupado');
  });

  it('vuelve a validar el rango del asiento al actualizar un boleto', async () => {
    const { servicio } = preparar(false);

    await expect(
      servicio.actualizar(15, { numeroAsiento: 3 }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('vuelve a validar que el asiento esté libre al actualizar un boleto', async () => {
    const { servicio } = preparar(true);

    await expect(servicio.actualizar(15, { numeroAsiento: 2 })).rejects.toThrow(
      'El asiento 2 ya está ocupado',
    );
  });

  it('usa el precio de la función cuando no se especifica precio pagado', async () => {
    const { servicio, boletos, fuenteDatos } = preparar(false);

    await servicio.crear({
      idFuncion: 7,
      idCliente: 3,
      numeroAsiento: 1,
    });

    expect(fuenteDatos.transaction).toHaveBeenCalledOnce();
    expect(boletos.create).toHaveBeenCalledWith(
      expect.objectContaining({ precioPagado: '12.50' }),
    );
    expect(boletos.save).toHaveBeenCalledOnce();
  });
});
