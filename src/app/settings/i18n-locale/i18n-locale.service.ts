import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { I18nLocaleDTO } from './dto/i18n-locale.dto';
import { UpdateI18nLocaleDTO } from './dto/update-i18n-locale.dto';

import { I18nLocaleRepository } from './repository/i18n-locale.repository';

import { I18nLocale } from '../../../entity/i18n-locale.entity';

import { I18nLocaleMapper } from './mapper/i18n-locale.mapper';



@Injectable()
export class I18nLocaleService {
    logger = new Logger(I18nLocaleService.name);

    constructor(@InjectRepository(I18nLocale) private i18nLocaleRepository: I18nLocaleRepository) { }

    async getAll(lang_key: string): Promise<I18nLocaleDTO[]> {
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

    async findById(id: number): Promise<I18nLocaleDTO | undefined> {
        try {
            const result = await this.i18nLocaleRepository
                .createQueryBuilder('i18n_locale')
                .leftJoinAndSelect('i18n_locale.options', 'options')
                .where('i18n_locale.id = :id', { id: id })
                .andWhere('options.lang_key = i18n_locale.lang_key')
                .getOne();
            if (result) {
                return I18nLocaleMapper.fromEntityToDTO(result);
            } else {
                throw new HttpException('I18n Locale is not found', HttpStatus.NOT_FOUND);
            }
        } catch (error) {
            throw new HttpException(error.message, error.status);
        }
    }

    async findByKey(key: string, lang_key?: string): Promise<I18nLocaleDTO | undefined> {
        try {
            const result = await this.i18nLocaleRepository
                .createQueryBuilder('i18n_locale')
                .leftJoinAndSelect('i18n_locale.options', 'options')
                .where('i18n_locale.key = :key', { key: key })
                .andWhere('i18n_locale.lang_key = :lang_key', { lang_key: lang_key })
                .getOne();

            if (result) {
                return I18nLocaleMapper.fromEntityToDTO(result);
            } else {
                throw new HttpException('I18n Locale is not found', HttpStatus.NOT_FOUND);
            }
        } catch (error) {
            throw new HttpException(error.message, error.status);
        }
    }

    async create(i18nLocaleData: I18nLocaleDTO): Promise<I18nLocale> {
        try {
            return await this.i18nLocaleRepository.save(i18nLocaleData);
        } catch (error) {
            throw new HttpException('I18n locale is already exists', HttpStatus.BAD_REQUEST);
        }
    }

    async update(id: any, i18nLocaleData: UpdateI18nLocaleDTO): Promise<I18nLocaleDTO> {
        await this.i18nLocaleRepository.update(id, i18nLocaleData);
        return this.findById(id);
    }

    async deleteById(id: number): Promise<I18nLocaleDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('I18n Locale is not found!', HttpStatus.NOT_FOUND);
        }
        await this.i18nLocaleRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('I18n Locale cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }
}
