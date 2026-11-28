import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard, CurrentUser } from '../auth/auth.guard';
import type { SessionUser } from '../auth/auth.guard';
import { UpdateProfileDto } from './dto/users.dto';
import { UsersService } from './users.service';

@ApiTags('Perfil')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('api/users/me')
export class UsersController {
  constructor(private readonly users: UsersService) {}
  @Get()
  @ApiOperation({ summary: 'Consultar el propio perfil' })
  profile(@CurrentUser() user: SessionUser) {
    return this.users.profile(user.id);
  }
  @Put()
  @ApiOperation({ summary: 'Actualizar el nombre del propio perfil' })
  update(@CurrentUser() user: SessionUser, @Body() body: UpdateProfileDto) {
    return this.users.update(user.id, body.nombre);
  }
}
