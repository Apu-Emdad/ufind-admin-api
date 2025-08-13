import { ClassSerializerInterceptor, Controller, Get, Logger, UseInterceptors, Version } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

import { LanguageDTO } from './dto/language.dto';
import { I18nLocaleDTO } from './dto/i18n-locale.dto';

import { LoggingInterceptor } from '../../client/interceptors/logging.interceptor';

import { LanguageService } from './language.service';


@Controller('languages')
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('Languages')
export class LanguageController {
    logger = new Logger('LanguageController');

    constructor(private readonly languageService: LanguageService) { }

    @Get('/')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'List all active records',
        type: LanguageDTO,
    })
    async getActiveLanguages(): Promise<LanguageDTO[]> {
        return await this.languageService.getActiveLanguages();
    }

    @Get('/all')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: LanguageDTO,
    })
    async getAll(): Promise<LanguageDTO[]> {
        return await this.languageService.getAll();
    }

    @Get('/i18n-locale')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'List all active records',
        type: I18nLocaleDTO,
    })
    async getActiveI18nLocales() {
        const jsi18nLocalesObj = {};
        const languages = await this.languageService.getActiveLanguages();
        for (const language of languages) {
            const locale: any[] = await this.languageService.getAllLocale(language.code);
            jsi18nLocalesObj[language.code] = await this.languageService.i18nTransformed(locale);
        }

        return jsi18nLocalesObj;
    }
}
