import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength, Matches } from 'class-validator';

export class CreateEstudianteDto {
  @ApiProperty({ example: 'Juan', description: 'Nombre del estudiante' })
  @IsString({ message: 'El nombre debe ser texto' })
  @MinLength(2, { message: 'El nombre debe tener mínimo 2 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede superar 100 caracteres' })
  nombre!: string;

  @ApiProperty({ example: 'Pérez', description: 'Apellido del estudiante' })
  @IsString({ message: 'El apellido debe ser texto' })
  @MinLength(2, { message: 'El apellido debe tener mínimo 2 caracteres' })
  @MaxLength(100, { message: 'El apellido no puede superar 100 caracteres' })
  apellido!: string;

  @ApiProperty({
    example: '3101234567',
    description: 'Número de celular (se guarda como texto)',
  })
  @IsString({ message: 'El celular debe ser texto' })
  @Matches(/^\+?[0-9]{7,15}$/, {
    message: 'El celular solo puede contener números y opcionalmente + al inicio',
  })
  Cedula!: string;
}