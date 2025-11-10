import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { ErrorResponseDto } from '../dto/base-response.dto';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let error: string | undefined;

    if (exception instanceof HttpException) {
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        if (
          'statusCode' in exceptionResponse &&
          'message' in exceptionResponse
        ) {
          return response.status(exception.getStatus()).json(exceptionResponse);
        }
      }

      status = exception.getStatus();
      message = exception.message || 'An error occurred';
    } else if (exception instanceof Error) {
      error =
        process.env.NODE_ENV === 'development' ? exception.stack : undefined;
      message = exception.message;
    }

    this.logger.error(
      `Error: ${message}`,
      exception instanceof Error ? exception.stack : undefined,
    );

    response.status(status).json(
      new ErrorResponseDto({
        statusCode: status,
        message,
        error: process.env.NODE_ENV === 'development' ? error : undefined,
      }),
    );
  }
}
