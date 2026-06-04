import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
 
@Entity('estudiantes')
export class Estudiante {
  @PrimaryGeneratedColumn()
  id!: number;
 
  @Column({ length: 100 })
  nombre!: string;
 
  @Column({ length: 100 })
  apellido!: string;
 

  @Column({ length: 20 })
  Cedula!: string;
 
  @CreateDateColumn()
  createdAt!: Date;
 
  @UpdateDateColumn()
  updatedAt!: Date;
}
 