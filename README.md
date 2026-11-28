# Sistema de Gestión de Cine

Un cine de la ciudad necesita una API REST para administrar sus salas, su cartelera de películas,
las funciones programadas y la venta de boletos a sus clientes. El sistema debe permitir registrar
las películas con sus géneros, programar funciones en una sala determinada y vender boletos
controlando que un mismo asiento no se venda dos veces para la misma función.

## Usa MySQL en Xampp

**Importa**, [`sql/cine.sql`](./sql/cine.sql) 


## Instalar y ejecutar

Desde PowerShell

```powershell
npm install
Copy-Item .env.example .env
```

Editar `.env` y configuracion de la conexion de XAMPP. en xampp la confi era
 `DB_USER=root`, `DB_PASSWORD=` (vacía) y `DB_PORT=3306`.

```powershell
npm run start:dev
```

La API estaria en `http://localhost:3000` y la documentación Scalar en
[`http://localhost:3000/docs`](http://localhost:3000/docs).


## Rutas disponibles

| Módulo | Rutas |
| --- | --- |
| Salas | `GET /salas`, `GET /salas/:id`, `POST /salas`, `PATCH /salas/:id`, `DELETE /salas/:id` |
| Géneros | `GET /generos`, `GET /generos/:id`, `POST /generos`, `PATCH /generos/:id`, `DELETE /generos/:id` |
| Películas | `GET /peliculas`, `GET /peliculas/:id`, `POST /peliculas`, `PATCH /peliculas/:id`, `DELETE /peliculas/:id` |
| Película-géneros | `POST /peliculas/:id/generos`, `DELETE /peliculas/:id/generos/:idGenero` |
| Funciones | `GET /funciones`, `GET /funciones/:id`, `POST /funciones`, `PATCH /funciones/:id`, `DELETE /funciones/:id` |
| Clientes | `GET /clientes`, `GET /clientes/:id`, `POST /clientes`, `PATCH /clientes/:id`, `DELETE /clientes/:id` |
| Boletos | `GET /boletos`, `GET /boletos/:id`, `POST /boletos`, `PATCH /boletos/:id`, `DELETE /boletos/:id` |
| Autenticación | `POST /auth/register`, `POST /auth/login` |

