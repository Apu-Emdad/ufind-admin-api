import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOneOptions } from 'typeorm';

import { PageMenuDTO } from './dto/page-menu.dto';

import { PageMenuMapper } from './mapper/page-menu.mapper';

import { PageMenuRepository } from './repository/page-menu.repository';

import { PageMenu } from '../../../entity/page-menu.entity';

@Injectable()
export class PageMenuService {
    logger = new Logger(PageMenuService.name);

    constructor(
        @InjectRepository(PageMenu) private menuRepository: PageMenuRepository,
    ) { }

    async findById(id: number): Promise<PageMenuDTO | undefined> {
        const result = await this.menuRepository.findOne({ where: { id } });
        return PageMenuMapper.fromEntityToDTO(result);
    }

    async findByFields(options: FindOneOptions<PageMenuDTO>): Promise<PageMenuDTO | undefined> {
        const result = await this.menuRepository.findOne(options);
        return PageMenuMapper.fromEntityToDTO(result);
    }

    async findAndCount(): Promise<[PageMenuDTO[], number]> {
        return await this.menuRepository.findAndCount();
    }

    async save(menuDTO: PageMenuDTO, creator?: number): Promise<PageMenuDTO | undefined> {
        const entity = PageMenuMapper.fromDTOtoEntity(menuDTO);
        if (creator) {
            if (!entity.created_by) {
                entity.created_by = creator;
            }
            entity.updated_by = creator;
        }
        const result = await this.menuRepository.save(entity);
        return PageMenuMapper.fromEntityToDTO(result);
    }

    async update(menuDTO: PageMenuDTO, updater?: number): Promise<PageMenuDTO | undefined> {
        const entity = PageMenuMapper.fromDTOtoEntity(menuDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        const result = await this.menuRepository.save(entity);
        return PageMenuMapper.fromEntityToDTO(result);
    }

    async deleteById(id: number): Promise<PageMenuDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('PageMenu is not found!', HttpStatus.NOT_FOUND);
        }
        await this.menuRepository.delete(id);
        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('PageMenu cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }
}
