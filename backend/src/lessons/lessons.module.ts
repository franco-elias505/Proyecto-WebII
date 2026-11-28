import { SequelizeModule } from '@nestjs/sequelize';
import { LessonEntity } from './entities/lesson.entity';
import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { CoursesModule } from '../courses/courses.module';
import { LessonsController } from './lessons.controller';
import { LessonsRepository } from './lessons.repository';
import { LessonsService } from './lessons.service';
import { StorageModule } from '../storage/storage.module';

@Module({
  imports: [
    SequelizeModule.forFeature([LessonEntity]),
    AuthModule,
    CoursesModule,
    StorageModule,
  ],
  controllers: [LessonsController],
  providers: [LessonsRepository, LessonsService],
  exports: [LessonsService, LessonsRepository],
})
export class LessonsModule {}
