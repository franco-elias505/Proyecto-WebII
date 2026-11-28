import { Injectable } from '@nestjs/common';
import { col, fn, where, UniqueConstraintError } from 'sequelize';
import { InjectModel } from '@nestjs/sequelize';
import { UserEntity } from '../users/entities/user.entity';
import { DatabaseRepository } from '../database/database.repository';

type PublicUser = {
  id: number;
  nombre: string;
  email: string;
  rol: 'estudiante' | 'instructor';
};

type LoginUser = PublicUser & { password_hash: string };

@Injectable()
export class AuthRepository {
  constructor(
    private readonly db: DatabaseRepository,
    @InjectModel(UserEntity) private readonly users: typeof UserEntity,
  ) {}

  async resourceCourse(kind: 'curso' | 'leccion' | 'pregunta', id: number) {
    const queries = {
      curso: 'SELECT id, instructor_id FROM cursos WHERE id = $id',
      leccion:
        'SELECT c.id, c.instructor_id FROM cursos c JOIN lecciones l ON l.curso_id = c.id WHERE l.id = $id',
      pregunta:
        'SELECT c.id, c.instructor_id FROM cursos c JOIN lecciones l ON l.curso_id = c.id JOIN preguntas p ON p.leccion_id = l.id WHERE p.id = $id',
    };
    const [course] = await this.db.select<{
      id: number;
      instructor_id: number;
    }>(queries[kind], { id });
    return course;
  }

  async isEnrolled(courseId: number, studentId: number) {
    const [result] = await this.db.select<{ existe: boolean }>(
      'SELECT EXISTS(SELECT 1 FROM inscripciones WHERE curso_id = $courseId AND estudiante_id = $studentId) AS existe',
      { courseId, studentId },
    );
    return result.existe;
  }

  findSessionUser(id: number) {
    return this.users.findByPk(id, { attributes: ['id', 'rol'], raw: true });
  }

  async createUser(
    data: Omit<LoginUser, 'id'>,
  ): Promise<PublicUser | undefined> {
    try {
      const user = await this.users.create({
        ...data,
        email: data.email.toLowerCase(),
      });
      return {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol,
      };
    } catch (error) {
      if (error instanceof UniqueConstraintError) return undefined;
      throw error;
    }
  }

  async findByEmail(email: string): Promise<LoginUser | undefined> {
    const user = await this.users.unscoped().findOne({
      attributes: ['id', 'nombre', 'email', 'rol', 'password_hash'],
      where: where(fn('lower', col('email')), email.toLowerCase()),
      raw: true,
    });
    return user ?? undefined;
  }
}
