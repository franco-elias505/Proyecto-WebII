import { SequelizeModule } from '@nestjs/sequelize';
import { ProgressEntity } from './entities/progress.entity';
import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { CoursesModule } from '../courses/courses.module';
import { InscriptionsModule } from '../inscriptions/inscriptions.module';
import { LessonsModule } from '../lessons/lessons.module';
import { ProgressController } from './progress.controller';
import { ProgressService } from './progress.service';

@Module({
  imports: [
    SequelizeModule.forFeature([ProgressEntity]),
    AuthModule,
    CoursesModule,
    LessonsModule,
    InscriptionsModule,
  ],
  controllers: [ProgressController],
  providers: [ProgressService],
  exports: [ProgressService],
})
export class ProgressModule {}
