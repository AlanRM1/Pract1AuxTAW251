import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateClienteDto {
  @ApiProperty({ example: 'Ana María' })
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  nombres: string;

  @ApiProperty({ example: 'Pérez' })
  @IsString()
  @MinLength(1)
  @MaxLength(80)
  paterno: string;

  @ApiProperty({ example: 'López' })
  @IsString()
  @MinLength(1)
  @MaxLength(80)
  materno: string;

  @ApiProperty({ example: 'ana@example.com' })
  @IsEmail()
  @MaxLength(180)
  email: string;
}
