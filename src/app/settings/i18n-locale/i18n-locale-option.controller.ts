import { ClassSerializerInterceptor, UseGuards, Controller, Get, Logger, UseInterceptors, Post, Body, Param, Put, Version, Delete } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { I18nLocaleOptions } from '../../../entity/i18n-locale-option.entity';

import { I18nLocaleOptionService } from './i18n-locale-option.service';

import { I18nLocaleOptionDTO } from './dto/i18n-locale-option.dto';


@Controller('settings/i18n-locale-option')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[Settings] I18n Locale Option')
export class I18nLocaleOptionController {
    logger = new Logger(I18nLocaleOptionController.name);

    constructor(private readonly i18nLocaleOptionRepository: I18nLocaleOptionService) { }

    @Get('/:id')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'The found record',
        type: I18nLocaleOptionDTO,
    })
    async getOne(@Param('id') id: number): Promise<I18nLocaleOptionDTO> {
        return await this.i18nLocaleOptionRepository.findById(id);
    }

    @Post()
    @Version('1')
    async create(@Body() i18nLocaleData: I18nLocaleOptionDTO): Promise<I18nLocaleOptions> {
        return this.i18nLocaleOptionRepository.create(i18nLocaleData);
    }

    @Put(':id')
    @Version('1')
    async update(
        @Param('id') id: string,
        @Body() i18nLocaleData: I18nLocaleOptionDTO,
    ): Promise<I18nLocaleOptionDTO> {
        return this.i18nLocaleOptionRepository.update(id, i18nLocaleData);
    }

    @Delete(':id')
    @Version('1')
    async delete(
        @Param('id') id: number,
    ): Promise<I18nLocaleOptionDTO> {
        return this.i18nLocaleOptionRepository.deleteById(id);
    }
}
