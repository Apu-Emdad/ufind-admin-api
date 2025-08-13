import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { I18nLocaleController } from './i18n-locale.controller';
import { I18nLocaleOptionController } from './i18n-locale-option.controller';

import { I18nLocaleService } from './i18n-locale.service';
import { I18nLocaleOptionService } from './i18n-locale-option.service';

import { I18nLocale } from '../../../entity/i18n-locale.entity';
import { I18nLocaleOptions } from '../../../entity/i18n-locale-option.entity';

@Module({
    imports: [TypeOrmModule.forFeature([I18nLocale, I18nLocaleOptions])],
    controllers: [I18nLocaleController, I18nLocaleOptionController],
    providers: [I18nLocaleService, I18nLocaleOptionService],
    exports: [I18nLocaleService, I18nLocaleOptionService],
})
export class I18nLocaleModule { }
