import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class LanguageInterceptor implements NestInterceptor {
	intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		const request = context.switchToHttp().getRequest();
		const acceptLanguage = request.headers['accept-language'];
		const language = acceptLanguage && acceptLanguage.length > 0 ? acceptLanguage.split(',')[0] : 'en';

		request.language = language;

		return next.handle();
	}
}
