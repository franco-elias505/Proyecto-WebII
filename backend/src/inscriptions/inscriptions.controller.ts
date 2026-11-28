import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard, CurrentUser, Roles } from '../auth/auth.guard';
import type { SessionUser } from '../auth/auth.guard';
import { IdParams } from '../common/request.dto';
import { EnrollCourseDto } from './dto/inscriptions.dto';
import { InscriptionsService } from './inscriptions.service';

@ApiTags('Inscripciones')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Roles('estudiante')
@Controller('api')
export class InscriptionsController {
  constructor(private readonly inscriptionsService: InscriptionsService) {}

  @Post(['cursos/:id/inscribirme', 'cursos/:id/inscripcion'])
  enrollByParam(@Param() { id }: IdParams, @CurrentUser() user: SessionUser) {
    return this.inscriptionsService.enroll(id, user.id);
  }

  @Post('inscripciones')
  enrollByBody(
    @Body() body: EnrollCourseDto,
    @CurrentUser() user: SessionUser,
  ) {
    return this.inscriptionsService.enroll(body.curso_id, user.id);
  }

  @Get('cursos/:id/inscripcion')
  status(@Param() { id }: IdParams, @CurrentUser() user: SessionUser) {
    return this.inscriptionsService.status(id, user.id);
  }

  @Get(['estudiante/cursos', 'inscripciones/mias'])
  myCourses(@CurrentUser() user: SessionUser) {
    return this.inscriptionsService.myCourses(user.id);
  }

  @Get('inscripciones/mis-cursos')
  myCoursesAlias(@CurrentUser() user: SessionUser) {
    return this.inscriptionsService.myCourses(user.id);
  }

  @Delete('inscripciones/:id')
  @HttpCode(200)
  cancel(@Param() { id }: IdParams, @CurrentUser() user: SessionUser) {
    return this.inscriptionsService.cancel(id, user.id);
  }
}
