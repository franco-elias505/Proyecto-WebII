const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { sequelize } = require('../dist/config/db.config');
const { NestFactory } = require('@nestjs/core');
const { JwtService } = require('@nestjs/jwt');
const { AppModule } = require('../dist/app.module');

async function main() {
  const ids = [];
  let app;
  let courseId;
  try {
    await sequelize.authenticate();
    app = await NestFactory.create(AppModule, {
      logger: false,
      abortOnError: false,
    });
    await app.listen(0, '127.0.0.1');
    const base = (await app.getUrl()) + '/api';
    const jwt = app.get(JwtService);
    const marker = randomUUID();
    async function actor(rol) {
      const created = await call(
        'POST',
        '/auth/register',
        null,
        {
          nombre: 'Integration',
          email: marker + ids.length + '@example.test',
          password: 'Integration-123!',
          rol,
        },
        201,
      );
      ids.push(created.usuario.id);
      assert(!('password_hash' in created.usuario));
      return {
        id: created.usuario.id,
        token: await jwt.signAsync({ sub: created.usuario.id, rol }),
      };
    }
    async function raw(method, path, user, body) {
      return fetch(base + path, {
        method,
        headers: {
          'content-type': 'application/json',
          ...(user ? { authorization: 'Bearer ' + user.token } : {}),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    }
    async function call(method, path, user, body, status = 200) {
      const response = await raw(method, path, user, body);
      const text = await response.text();
      assert.equal(response.status, status, method + ' ' + path + ' ' + text);
      assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
      return text ? JSON.parse(text) : null;
    }
    const owner = await actor('instructor');
    const other = await actor('instructor');
    const student = await actor('estudiante');
    const second = await actor('estudiante');
    await call(
      'POST',
      '/auth/register',
      null,
      {
        nombre: 'Duplicate',
        email: marker.toUpperCase() + '0@example.test',
        password: 'Integration-123!',
        rol: 'instructor',
      },
      409,
    );
    const logged = await call('POST', '/auth/login', null, {
      email: marker + '0@example.test',
      password: 'Integration-123!',
    });
    assert.equal(logged.usuario.id, owner.id);
    assert(!('password_hash' in logged.usuario));
    owner.token = logged.accessToken;
    await call(
      'POST',
      '/auth/login',
      null,
      { email: marker + '0@example.test', password: 'incorrect-password' },
      401,
    );

    await call('GET', '/users/me', null, undefined, 401);
    const profile = await call('PUT', '/users/me', student, {
      nombre: 'Updated student',
    });
    assert.equal(profile.id, student.id);
    assert.equal(profile.nombre, 'Updated student');
    assert(!('password_hash' in profile));
    await call(
      'PUT',
      '/users/me',
      student,
      { nombre: 'Wrong', rol: 'instructor' },
      400,
    );
    await call('PUT', '/users/me', student, { nombre: '   ' }, 400);
    assert.equal(
      (await call('GET', '/users/me', second)).nombre,
      'Integration',
    );
    const course = await call(
      'POST',
      '/cursos',
      owner,
      {
        titulo: marker,
        descripcion: 'Integration course',
        categoria: marker,
        nivel: 'Basico',
      },
      201,
    );
    courseId = course.id;
    const cp = '/cursos/' + courseId;
    let summary = await call(
      'GET',
      '/instructor/cursos/' + courseId + '/resumen',
      owner,
    );
    assert.equal(summary.inscritos, 0);
    assert.equal(summary.progreso_promedio, 0);
    assert.equal(summary.nota_promedio, null);
    assert.equal(summary.cuello_botella, null);
    const first = await call(
      'POST',
      cp + '/lecciones',
      owner,
      { titulo: 'Read first', tipo: 'contenido', contenido: 'Read this first' },
      201,
    );
    const quiz = await call(
      'POST',
      cp + '/lecciones',
      owner,
      { titulo: 'Quiz', tipo: 'cuestionario', notaMinima: 70 },
      201,
    );
    const last = await call(
      'POST',
      cp + '/lecciones',
      owner,
      { titulo: 'Finish', tipo: 'contenido', contenido: 'Finish the course' },
      201,
    );
    const qp = '/lecciones/' + quiz.id;
    const question = await call(
      'POST',
      qp + '/preguntas',
      owner,
      {
        enunciado: 'Correct option?',
        opciones: ['A', 'B'],
        indice_correcto: 1,
      },
      201,
    );
    await call(
      'PUT',
      '/preguntas/' + question.id,
      other,
      { enunciado: 'Wrong owner', opciones: ['A', 'B'], indice_correcto: 1 },
      403,
    );
    await call('GET', qp + '/preguntas', student, undefined, 403);
    await call(
      'POST',
      qp + '/preguntas',
      owner,
      { enunciado: 'Whitespace', opciones: [' ', 'B'], indice_correcto: 0 },
      400,
    );
    const extra = await call(
      'POST',
      qp + '/preguntas',
      owner,
      { enunciado: 'Extra', opciones: ['A', 'B'], indice_correcto: 0 },
      201,
    );
    await call('PUT', '/preguntas/' + extra.id, owner, {
      enunciado: 'Edited',
      opciones: ['A', 'B', 'C'],
      indice_correcto: 2,
    });
    await call('DELETE', '/preguntas/' + extra.id, owner, undefined, 200);
    assert.equal((await call('GET', qp + '/preguntas', owner)).length, 1);
    await call('PATCH', cp + '/estado', owner, { estado: 'publicado' });
    const enrollment = await call(
      'POST',
      cp + '/inscripcion',
      student,
      undefined,
      201,
    );
    const duplicates = await Promise.all([
      raw('POST', cp + '/inscripcion', second),
      raw('POST', cp + '/inscripcion', second),
    ]);
    assert.deepEqual(
      duplicates.map((r) => r.status).sort((a, b) => a - b),
      [201, 409],
    );
    await Promise.all(duplicates.map((r) => r.text()));
    await call('POST', cp + '/inscripcion', student, undefined, 409);
    await call('POST', '/inscripciones', student, {}, 400);
    await call('GET', qp + '/cuestionario', student, undefined, 403);
    await call('POST', qp + '/completar', student, undefined, 400);
    await call(
      'POST',
      '/lecciones/' + first.id + '/completar',
      student,
      undefined,
      200,
    );
    await call(
      'POST',
      '/lecciones/' + first.id + '/completar',
      second,
      undefined,
      200,
    );
    const publicQuiz = await call('GET', qp + '/cuestionario', student);
    assert(publicQuiz.preguntas.every((q) => !('indice_correcto' in q)));
    const payload = (option) => ({
      respuestas: [{ pregunta_id: question.id, opcion_seleccionada: option }],
    });
    await call(
      'POST',
      qp + '/intentos',
      student,
      { respuestas: [{ pregunta_id: question.id, opcion_seleccionada: 10 }] },
      400,
    );
    assert.equal(
      (await call('GET', qp + '/cuestionario', student)).progreso.intentos,
      0,
    );
    const failed = await call('POST', qp + '/intentos', student, payload(0));
    assert.equal(failed.nota, 0);
    assert.equal(failed.aprobado, false);
    await call('GET', '/lecciones/' + last.id, student, undefined, 403);
    const passed = await call('POST', qp + '/intentos', student, payload(1));
    assert.equal(passed.nota, 100);
    assert.equal(passed.aprobado, true);
    const third = await call('POST', qp + '/intentos', student, payload(0));
    assert.equal(third.mejor_nota, 100);
    assert.equal(third.completada, true);
    await call('POST', qp + '/intentos', student, payload(1), 403);
    await call(
      'DELETE',
      '/inscripciones/' + enrollment.id,
      student,
      undefined,
      409,
    );
    const attempts = await Promise.all(
      Array.from({ length: 4 }, () =>
        raw('POST', qp + '/intentos', second, payload(0)),
      ),
    );
    assert.deepEqual(
      attempts.map((r) => r.status).sort((a, b) => a - b),
      [200, 200, 200, 403],
    );
    await Promise.all(attempts.map((r) => r.text()));
    await call('GET', '/lecciones/' + last.id, student);
    await call('GET', '/lecciones/' + last.id, second, undefined, 403);
    const mine = await call('GET', '/inscripciones/mias', student);
    assert.equal(
      mine.find((c) => c.curso_id === courseId).siguiente_leccion_id,
      last.id,
    );
    const progress = await call('GET', cp + '/progreso', student);
    assert.equal(progress.lecciones_completadas, 2);
    summary = await call(
      'GET',
      '/instructor/cursos/' + courseId + '/resumen',
      owner,
    );
    assert.equal(summary.inscritos, 2);
    assert.equal(summary.progreso_promedio, 50);
    assert.equal(summary.nota_promedio, 50);
    assert.equal(summary.completaron, 0);
    assert.deepEqual(
      summary.lecciones.map((l) => l.alcanzaron),
      [2, 2, 1],
    );
    assert.equal(summary.cuello_botella.leccion_id, quiz.id);
    await call(
      'GET',
      '/instructor/cursos/' + courseId + '/resumen',
      other,
      undefined,
      403,
    );
    await call(
      'GET',
      '/instructor/cursos/' + courseId + '/resumen',
      student,
      undefined,
      403,
    );
    await call(
      'POST',
      '/lecciones/' + last.id + '/completar',
      student,
      undefined,
      200,
    );
    summary = await call(
      'GET',
      '/instructor/cursos/' + courseId + '/resumen',
      owner,
    );
    assert.equal(summary.completaron, 1);
    assert.equal(summary.progreso_promedio, 66.67);
    await call('PATCH', cp + '/estado', owner, { estado: 'archivado' });
    await call('GET', '/lecciones/' + last.id, student);
    console.log(
      'OK: perfil propio, preguntas, inscripcion concurrente, avance secuencial, notas privadas, maximo 3 intentos concurrentes, mejor nota y analiticas reales.',
    );
  } finally {
    try {
      if (app) await app.close();
      await sequelize.transaction(async (transaction) => {
        if (courseId) {
          await sequelize.query(
            'DELETE FROM inscripciones WHERE curso_id=$id',
            { bind: { id: courseId }, transaction },
          );
          await sequelize.query('DELETE FROM cursos WHERE id=$id', {
            bind: { id: courseId },
            transaction,
          });
        }
        if (ids.length)
          await sequelize.query(
            'DELETE FROM usuarios WHERE id=ANY($ids::integer[])',
            { bind: { ids }, transaction },
          );
      });
    } finally {
      await sequelize.close();
    }
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
