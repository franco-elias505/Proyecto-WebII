import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
  constructor(private readonly repository: UsersRepository) {}
  async profile(id: number) {
    const user = await this.repository.find(id);
    if (!user) throw new NotFoundException('Usuario no encontrado.');
    return user;
  }
  async update(id: number, nombre: string) {
    const user = await this.repository.update(id, nombre);
    if (!user) throw new NotFoundException('Usuario no encontrado.');
    return user;
  }
}
