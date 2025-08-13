import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import { Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const status = exception.getStatus();
        response
            .status(status)
            .json({
                status: false,
                statusCode: status,
                total_count: exception['response'].count || 0,
                message: exception['response'].message,
                translate_code: exception['response'].translate_code || null,
                data: exception['response'].data || null
            });
    }
}
