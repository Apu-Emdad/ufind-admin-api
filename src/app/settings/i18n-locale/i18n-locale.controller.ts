import { ClassSerializerInterceptor, UseGuards, Controller, Get, Logger, UseInterceptors, Post, Body, Param, Put, Version, Req } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { I18nLocaleDTO } from './dto/i18n-locale.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { I18nLocaleService } from './i18n-locale.service';
import { I18nLocale } from '../../../entity/i18n-locale.entity';
import { UpdateI18nLocaleDTO } from './dto/update-i18n-locale.dto';


@Controller('settings/i18n-locale')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[Settings] I18n Locale')
export class I18nLocaleController {
    logger = new Logger('I18nLocaleController');

    constructor(private readonly i18nLocaleService: I18nLocaleService) { }

    @Get('/')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'List all active records',
        type: I18nLocaleDTO,
    })
    async getActiveI18nLocales(@Req() req: any): Promise<I18nLocaleDTO[]> {
        return await this.i18nLocaleService.getAll(req.language);
    }

    @Get('/:key')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'The found record',
        type: I18nLocaleDTO,
    })
    @ApiQuery({ name: 'lang_key', required: false, type: String })
    async getOne(@Param('key') key: string, @Req() req: any): Promise<I18nLocaleDTO> {
        return await this.i18nLocaleService.findByKey(key, req.query.lang_key ?? req.language);
    }

    @Post()
    @Version('1')
    async create(@Body() i18nLocaleData: I18nLocaleDTO): Promise<I18nLocale> {
        return this.i18nLocaleService.create(i18nLocaleData);
    }

    @Put(':id')
    @Version('1')
    async update(
        @Param('id') id: string,
        @Body() i18nLocaleData: UpdateI18nLocaleDTO,
    ): Promise<I18nLocaleDTO> {
        return this.i18nLocaleService.update(id, i18nLocaleData);
    }
}
