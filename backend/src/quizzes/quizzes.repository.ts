import { InjectModel } from '@nestjs/sequelize';
import { QuestionEntity } from './entities/question.entity';
import { Injectable } from '@nestjs/common';
import type { Transaction } from 'sequelize';
import { DatabaseRepository } from '../database/database.repository';
import { CreateQuestionDto } from './dto/quizzes.dto';

export type PublicQuestion = {
  id: number;
  leccion_id: number;
  enunciado: string;
  opciones: string[];
};

export type FullQuestion = PublicQuestion & {
  indice_correcto: number;
};

export type LessonProgress = {
  id: number;
  curso_id: number;
  inscripcion_id: number;
  leccion_id: number;
  completada: boolean;
  intentos: number;
  mejor_nota: number | null;
};

@Injectable()
export class QuizzesRepository {
  constructor(
    private readonly db: DatabaseRepository,
    @InjectModel(QuestionEntity)
    private readonly questions: typeof QuestionEntity,
  ) {}

  findPublicQuestions(
    lessonId: number,
    transaction?: Transaction,
  ): Promise<PublicQuestion[]> {
    return this.questions.findAll({
      where: { leccion_id: lessonId },
      attributes: ['id', 'leccion_id', 'enunciado', 'opciones'],
      order: [['id', 'ASC']],
      raw: true,
      transaction,
    });
  }
  findQuestionsWithAnswers(
    lessonId: number,
    transaction?: Transaction,
  ): Promise<FullQuestion[]> {
    return this.questions.unscoped().findAll({
      where: { leccion_id: lessonId },
      order: [['id', 'ASC']],
      raw: true,
      transaction,
    });
  }
  findQuestionById(id: number, transaction?: Transaction) {
    return this.questions.unscoped().findByPk(id, { transaction, raw: true });
  }
  async createQuestion(
    lessonId: number,
    data: CreateQuestionDto,
    transaction?: Transaction,
  ): Promise<FullQuestion> {
    const question = await this.questions.create(
      {
        enunciado: data.enunciado,
        opciones: data.opciones,
        indice_correcto: data.indice_correcto,
        leccion_id: lessonId,
      },
      { transaction },
    );
    return question.get({ plain: true });
  }
  async updateQuestion(
    id: number,
    data: CreateQuestionDto,
    transaction?: Transaction,
  ): Promise<FullQuestion> {
    const [, questions] = await this.questions
      .unscoped()
      .update(
        {
          enunciado: data.enunciado,
          opciones: data.opciones,
          indice_correcto: data.indice_correcto,
        },
        { where: { id }, returning: true, transaction },
      );
    return questions[0].get({ plain: true });
  }
  async deleteQuestion(id: number, transaction?: Transaction) {
    await this.questions.destroy({ where: { id }, transaction });
  }

  async getProgress(
    enrollmentId: number,
    lessonId: number,
    transaction?: Transaction,
  ) {
    const [progress] = await this.db.select<LessonProgress>(
      `SELECT id, curso_id, inscripcion_id, leccion_id, completada, intentos, mejor_nota
       FROM progreso
       WHERE inscripcion_id = $enrollmentId AND leccion_id = $lessonId`,
      { enrollmentId, lessonId },
      transaction,
    );
    return progress;
  }

  async recordQuizAttempt(
    courseId: number,
    enrollmentId: number,
    lessonId: number,
    newAttempts: number,
    newBestGrade: number,
    completed: boolean,
    transaction: Transaction,
  ) {
    await this.db.execute(
      `INSERT INTO progreso (curso_id, inscripcion_id, leccion_id, completada, intentos, mejor_nota, actualizado_en)
       VALUES ($courseId, $enrollmentId, $lessonId, $completed, $newAttempts, $newBestGrade, now())
       ON CONFLICT (inscripcion_id, leccion_id)
       DO UPDATE SET
         intentos = $newAttempts,
         mejor_nota = $newBestGrade,
         completada = progreso.completada OR $completed,
         actualizado_en = now()`,
      {
        courseId,
        enrollmentId,
        lessonId,
        newAttempts,
        newBestGrade,
        completed,
      },
      transaction,
    );
  }
}
