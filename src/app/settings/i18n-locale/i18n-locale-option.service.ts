import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { I18nLocaleOptionRepository } from './repository/i18n-locale-option.repository';

import { I18nLocaleOptionDTO } from './dto/i18n-locale-option.dto';

import { I18nLocaleOptions } from '../../../entity/i18n-locale-option.entity';

import { I18nLocaleOptionMapper } from './mapper/i18n-locale-option.mapper';

import { I18nLocaleService } from './i18n-locale.service';


@Injectable()
export class I18nLocaleOptionService {
    logger = new Logger(I18nLocaleOptionService.name);

    constructor(
        @InjectRepository(I18nLocaleOptions) private i18nLocaleOptionRepository: I18nLocaleOptionRepository,
        private i18nLocaleService: I18nLocaleService
    ) { }

    async findById(id: number): Promise<I18nLocaleOptionDTO | undefined> {
        try {
            const result = await this.i18nLocaleOptionRepository.findOne({ where: { id } });
            if (result) {
                return I18nLocaleOptionMapper.fromEntityToDTO(result);
            } else {
                throw new HttpException('I18nLocale not found', HttpStatus.NOT_FOUND);
            }
        } catch (error) {
            throw new HttpException('I18nLocale not found', HttpStatus.NOT_FOUND);
        }
    }

    async create(i18nLocaleOptionDTO: I18nLocaleOptionDTO): Promise<I18nLocaleOptions> {
        try {
            const i18nLocale = await this.i18nLocaleService.findByKey(i18nLocaleOptionDTO.i18n_locale_key, i18nLocaleOptionDTO.lang_key);
            if (i18nLocale) {
                return await this.i18nLocaleOptionRepository.save(i18nLocaleOptionDTO);
            } else {
                throw new HttpException('I18nLocale i18n_locale_key data not found', HttpStatus.NOT_FOUND);
            }
        } catch (error) {
            if (error.status === 404) {
                throw new HttpException(error.response, error.status);
            } else {
                throw new HttpException('I18n locale option is already exists', HttpStatus.BAD_REQUEST);
            }
        }
    }

    async update(id: any, i18nLocaleOptionDTO: I18nLocaleOptionDTO): Promise<I18nLocaleOptionDTO> {
        try {
            const i18nLocale = await this.i18nLocaleService.findByKey(i18nLocaleOptionDTO.i18n_locale_key, i18nLocaleOptionDTO.lang_key);
            if (i18nLocale) {
                await this.i18nLocaleOptionRepository.update(id, i18nLocaleOptionDTO);
                return this.findById(id);
            } else {
                throw new HttpException('I18nLocale i18n_locale_key data not found', HttpStatus.NOT_FOUND);
            }
        } catch (error) {
            if (error.status === 404) {
                throw new HttpException(error.response, error.status);
            } else {
                throw new HttpException('I18n locale option is already exists', HttpStatus.BAD_REQUEST);
            }
        }
    }

    async deleteById(id: number): Promise<I18nLocaleOptionDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('I18n locale option is not found!', HttpStatus.NOT_FOUND);
        }
        await this.i18nLocaleOptionRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('I18n locale option cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }
}
