import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Estudiante } from './entities/estudiante.entity';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';

@Injectable()
export class EstudianteService {
  constructor(
    @InjectRepository(Estudiante)
    private readonly estudianteRepository: Repository<Estudiante>,
  ) {}

  // ─── Crear estudiante ─────────────────────────────────────────────────────
  async create(dto: CreateEstudianteDto): Promise<Estudiante> {
    // Verifica que la cédula no esté registrada
    const existente = await this.estudianteRepository.findOne({
      where: { Cedula: dto.Cedula },
    });

    if (existente) {
      throw new ConflictException(
        `Ya existe un estudiante con la cédula ${dto.Cedula}`,
      );
    }

    const estudiante = this.estudianteRepository.create(dto);
    return this.estudianteRepository.save(estudiante);
  }

  // ─── Obtener todos ────────────────────────────────────────────────────────
  async findAll(): Promise<Estudiante[]> {
    return this.estudianteRepository.find({
      order: { apellido: 'ASC', nombre: 'ASC' },
    });
  }

  // ─── Obtener uno por ID ───────────────────────────────────────────────────
  async findOne(id: number): Promise<Estudiante> {
    const estudiante = await this.estudianteRepository.findOne({
      where: { id },
    });

    if (!estudiante) {
      throw new NotFoundException(`Estudiante con id ${id} no encontrado`);
    }

    return estudiante;
  }
}