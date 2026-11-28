import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UserEntity } from './entities/user.entity';
export type UserProfile = {
  id: number;
  nombre: string;
  email: string;
  rol: 'estudiante' | 'instructor';
  creado_en: Date;
};

@Injectable()
export class UsersRepository {
  constructor(
    @InjectModel(UserEntity) private readonly users: typeof UserEntity,
  ) {}
  find(id: number): Promise<UserProfile | null> {
    return this.users.findByPk(id, {
      attributes: ['id', 'nombre', 'email', 'rol', 'creado_en'],
      raw: true,
    });
  }
  async update(id: number, nombre: string): Promise<UserProfile | undefined> {
    const [, users] = await this.users.update(
      { nombre },
      {
        where: { id },
        returning: ['id', 'nombre', 'email', 'rol', 'creado_en'],
      },
    );
    const user = users[0];
    if (!user) return undefined;
    const { email, rol, creado_en } = user;
    return { id: user.id, nombre: user.nombre, email, rol, creado_en };
  }
}
