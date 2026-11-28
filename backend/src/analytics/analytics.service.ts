import { Injectable } from '@nestjs/common';
import { CoursesService } from '../courses/courses.service';
import { AnalyticsRepository } from './analytics.repository';

@Injectable()
export class AnalyticsService {
  constructor(
    private readonly courses: CoursesService,
    private readonly repository: AnalyticsRepository,
  ) {}
  summary(courseId: number, ownerId: number) {
    return this.courses.withOwner(
      courseId,
      ownerId,
      async (course, transaction) => {
        const students = await this.repository.students(courseId, transaction);
        const lessons = await this.repository.retention(courseId, transaction);
        const total = students.length;
        const gradeCount = students.reduce(
          (sum, s) => sum + s.notas_cantidad,
          0,
        );
        const round = (value: number) => Math.round(value * 100) / 100;
        const stops = lessons.map((lesson, index) => ({
          leccion_id: lesson.id,
          titulo: lesson.titulo,
          orden: lesson.orden,
          estudiantes: Math.max(
            0,
            lesson.alcanzaron -
              (lessons[index + 1]?.alcanzaron ?? lesson.completaron),
          ),
          siguiente: lessons[index + 1]?.titulo ?? null,
        }));
        const bottleneck = stops.reduce<(typeof stops)[number] | null>(
          (best, item) =>
            item.estudiantes > (best?.estudiantes ?? 0) ? item : best,
          null,
        );
        return {
          curso: {
            id: course.id,
            titulo: course.titulo,
            estado: course.estado,
          },
          inscritos: total,
          progreso_promedio:
            total && lessons.length
              ? round(
                  (students.reduce((sum, s) => sum + s.completadas, 0) /
                    total /
                    lessons.length) *
                    100,
                )
              : 0,
          nota_promedio: gradeCount
            ? round(
                students.reduce((sum, s) => sum + s.notas_total, 0) /
                  gradeCount,
              )
            : null,
          completaron: lessons.length
            ? students.filter((s) => s.completadas === lessons.length).length
            : 0,
          lecciones: lessons,
          cuello_botella: bottleneck,
        };
      },
    );
  }
}
