import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  AuthGuard,
  CurrentUser,
  ResourceAccess,
  Roles,
} from '../auth/auth.guard';
import type { SessionUser } from '../auth/auth.guard';
import { IdParams } from '../common/request.dto';
import { AnalyticsService } from './analytics.service';

@ApiTags('Panel del instructor')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Roles('instructor')
@Controller('api/instructor/cursos')
export class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}
  @Get(':id/resumen')
  @ResourceAccess('curso', 'owner')
  @ApiOperation({
    summary: 'Inscritos, avance, notas y retención del curso propio',
  })
  summary(@Param() { id }: IdParams, @CurrentUser() user: SessionUser) {
    return this.analytics.summary(id, user.id);
  }
}
