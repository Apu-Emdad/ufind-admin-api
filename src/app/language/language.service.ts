import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { LanguageDTO } from './dto/language.dto';
import { I18nLocaleDTO } from '../settings/i18n-locale/dto/i18n-locale.dto';

import { LanguageRepository } from './repository/language.repository';
import { I18nLocaleRepository } from '../settings/i18n-locale/repository/i18n-locale.repository';

import { Language } from '../../entity/language.entity';
import { I18nLocale } from '../../entity/i18n-locale.entity';

import { I18nLocaleMapper } from './mapper/i18n-locale.mapper';

@Injectable()
export class LanguageService {
    logger = new Logger('LanguageService');

    constructor(
        @InjectRepository(I18nLocale) private i18nLocaleRepository: I18nLocaleRepository,
        @InjectRepository(Language) private languageRepository: LanguageRepository) { }

    async getAll(): Promise<LanguageDTO[]> {
        return await this.languageRepository.find({
            select: ['code', 'name', 'is_active', 'is_deleted', 'is_default'],
        });
    }

    async getAllLocale(lang_key: string): Promise<I18nLocaleDTO[]> {
        const resultList = await this.i18nLocaleRepository
            .createQueryBuilder('i18n_locale')
            .leftJoinAndSelect('i18n_locale.options', 'options', 'options.i18n_locale_key = i18n_locale.key AND options.lang_key = :lang_key')
            .where('i18n_locale.lang_key = :lang_key', { lang_key })
            .andWhere('i18n_locale.is_active = :is_active', { is_active: true })
            .andWhere('i18n_locale.is_deleted = :is_deleted', { is_deleted: false })
            .setParameter('lang_key', lang_key)
            .getMany();

        const result: I18nLocaleDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(page => result.push(I18nLocaleMapper.fromEntityToDTO(page)));
        }
        return result;
    }

    async getActiveLanguages(): Promise<LanguageDTO[]> {
        return await this.languageRepository.find({
            select: ['code', 'name', 'is_default'],
            where: {
                is_active: true,
                is_deleted: false,
            },
        });
    }

    async i18nTransformed(i18nLocale: I18nLocale[]) {
        try {
            const transformedData = {};
            i18nLocale.forEach((item: I18nLocale) => {
                transformedData[item.key] = {
                    title: item.title,
                    key: item.key,
                    value: item.value,
                    options: item.options.map((r => {
                        return {
                            title: r.title,
                            key: r.key,
                            value: r.value,
                        }
                    }))
                };
            });
            return transformedData;
        } catch (error) {
            throw new HttpException('I18n locale is already exists', HttpStatus.BAD_REQUEST);
        }
    }
}
