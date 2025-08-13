import { CallHandler, ExecutionContext, Injectable, NestInterceptor, Logger } from '@nestjs/common';

import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';

import { API_RESPONSE_DESCRIPTION_KEY } from './decorator/api.response.description';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    constructor(private reflector: Reflector) { }

    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const req: Request = context.switchToHttp().getRequest();
        const handler = context.getHandler();
        const description = this.reflector.get<string>(API_RESPONSE_DESCRIPTION_KEY, handler);

        Logger.debug(
            `${context.getClass().name}.${context.getHandler().name}() : ${req.method} ${req.url}`,
            'LoggingInterceptor',
        );

        // Skip modifying responses handled directly using @Res()
        // Check if the URL matches the image pattern
        const imagePattern = /\.(jpg|jpeg|png|gif)$/i;
        if (req.url && imagePattern.test(req.url)) {
            return next.handle();
        }
        return next.handle().pipe(
            map(response => {
                const data = {
                    status: true,
                    statusCode: context.switchToHttp().getResponse().statusCode,
                    total_count: response.count || 0,
                    message: response.message || description || null,
                    translate_code: response.translate_code || null,
                    data: response.data || response,
                };
                return data;
            }),
        );
    }
}
