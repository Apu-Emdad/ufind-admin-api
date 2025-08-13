import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { Observable } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

import { Logs } from '../../entity/log.entity';
import { appDataSource } from '../../orm.config';

@Injectable()
export class ReqLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP_REQUEST');

  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
    // Extract request and response objects
    const req = context.switchToHttp().getRequest();
    const res = context.switchToHttp().getResponse();
    const { ip, method, url, params, body, query, headers } = req;
    delete headers['cookie'];
    delete headers['authorization'];

    // Record current timestamp
    const now = Date.now();

    // Construct log message
    const logMessage =
      `METHOD - ${method} | URL - ${url} | ` +
      (`QUERY - ${JSON.stringify(query)} | PARAMS - ${JSON.stringify(params)} | BODY - ${JSON.stringify(body)} `) +
      `${this.getColorizedStatusCode(res.statusCode)} ${Date.now() - now} ms`;

    // log data save
    const entity = new Logs();
    entity.body = JSON.stringify(body);
    entity.method = method;
    entity.remote_address = ip;
    entity.url = url;
    entity.params = JSON.stringify(params);
    entity.query = JSON.stringify(query);
    entity.headers = JSON.stringify(headers);

    if (req.user && req.user.user_id) {
      entity.created_by = req.user.user_id;
      entity.updated_by = req.user.user_id;
    }

    const logRepository = appDataSource.getRepository(Logs);
    await logRepository.save(entity);

    // Handle the observable
    return next.handle().pipe(
      tap(() => {
        // Log request details on success
        req.url && this.logger.log(logMessage);
      }),
      catchError((error) => {
        // Log request details on error and rethrow the error
        req.url && this.logger.log(logMessage);
        throw error;
      }),
    );
  }

  private getColorizedStatusCode(statusCode: number): string {
    // ANSI escape codes for colorization
    const yellow = '\x1b[33m';
    const reset = '\x1b[0m';

    return `${yellow}${statusCode}${reset}`;
  }
}