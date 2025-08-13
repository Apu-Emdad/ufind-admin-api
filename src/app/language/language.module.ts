import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { LanguageController } from './language.controller';

import { LanguageService } from './language.service';

import { Language } from '../../entity/language.entity';
import { I18nLocale } from '../../entity/i18n-locale.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Language, I18nLocale])],
    controllers: [LanguageController],
    providers: [LanguageService],
    exports: [LanguageService],
})
export class LanguageModule { }
