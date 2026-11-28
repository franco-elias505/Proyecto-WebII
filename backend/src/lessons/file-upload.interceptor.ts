import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import fileUpload from 'express-fileupload';
import type { Request, Response } from 'express';
import { from, switchMap } from 'rxjs';
import { MAX_UPLOAD_BYTES } from '../storage/upload.constants';

@Injectable()
export class FileUploadInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const http = context.switchToHttp();
    const parse = new Promise<void>((accept, reject) => {
      fileUpload({
        limits: {
          // Busboy marks files truncated when they reach its limit exactly.
          // StorageService applies the inclusive 25 MB limit after parsing.
          fileSize: MAX_UPLOAD_BYTES + 1,
          files: 2,
          fields: 1,
          fieldSize: 1024,
          parts: 3,
        },
        uploadTimeout: 30_000,
      })(
        http.getRequest<Request>(),
        http.getResponse<Response>(),
        (error?: unknown) =>
          error
            ? reject(
                new BadRequestException(
                  'No se pudo procesar el archivo multipart.',
                ),
              )
            : accept(),
      );
    });
    return from(parse).pipe(switchMap(() => next.handle()));
  }
}
