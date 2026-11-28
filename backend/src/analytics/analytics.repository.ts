import { Injectable } from '@nestjs/common';
import type { Transaction } from 'sequelize';
import { DatabaseRepository } from '../database/database.repository';

@Injectable()
export class AnalyticsRepository {
  constructor(private readonly db: DatabaseRepository) {}
  students(courseId: number, transaction: Transaction) {
    return this.db.select<{
      inscripcion_id: number;
      completadas: number;
      notas_total: number;
      notas_cantidad: number;
    }>(
      `SELECT i.id AS inscripcion_id,
        count(l.id) FILTER (WHERE CASE WHEN l.tipo='cuestionario' THEN COALESCE(p.mejor_nota >= l.nota_minima,false) ELSE COALESCE(p.completada,false) END)::integer AS completadas,
        COALESCE(sum(p.mejor_nota) FILTER (WHERE l.tipo='cuestionario' AND p.intentos>0),0)::float AS notas_total,
        count(p.id) FILTER (WHERE l.tipo='cuestionario' AND p.intentos>0)::integer AS notas_cantidad
       FROM inscripciones i LEFT JOIN lecciones l ON l.curso_id=i.curso_id
       LEFT JOIN progreso p ON p.inscripcion_id=i.id AND p.leccion_id=l.id
       WHERE i.curso_id=$courseId GROUP BY i.id`,
      { courseId },
      transaction,
    );
  }
  retention(courseId: number, transaction: Transaction) {
    // Reading content has no persisted "opened" event. Reached means eligible
    // according to the same sequential prerequisites used by the lesson reader.
    return this.db.select<{
      id: number;
      titulo: string;
      orden: number;
      tipo: string;
      alcanzaron: number;
      completaron: number;
    }>(
      `SELECT l.id,l.titulo,l.orden,l.tipo,
        count(i.id) FILTER (WHERE NOT EXISTS (
          SELECT 1 FROM lecciones prev LEFT JOIN progreso pp ON pp.leccion_id=prev.id AND pp.inscripcion_id=i.id
          WHERE prev.curso_id=l.curso_id AND prev.orden<l.orden AND NOT (
            CASE WHEN prev.tipo='cuestionario' THEN COALESCE(pp.mejor_nota>=prev.nota_minima,false) ELSE COALESCE(pp.completada,false) END
          )
        ))::integer AS alcanzaron,
        count(i.id) FILTER (WHERE CASE WHEN l.tipo='cuestionario' THEN COALESCE(p.mejor_nota>=l.nota_minima,false) ELSE COALESCE(p.completada,false) END)::integer AS completaron
       FROM lecciones l LEFT JOIN inscripciones i ON i.curso_id=l.curso_id
       LEFT JOIN progreso p ON p.inscripcion_id=i.id AND p.leccion_id=l.id
       WHERE l.curso_id=$courseId GROUP BY l.id ORDER BY l.orden,l.id`,
      { courseId },
      transaction,
    );
  }
}
