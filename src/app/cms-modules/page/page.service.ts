import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { FindManyOptions } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { PageDTO } from './dto/page.dto';

import { PageRepository } from './repository/page.repository';
import { PageBuilderRepository } from './repository/page-builder.repository';

import { PageMapper } from './mapper/page.mapper';

import { PageBuilder } from '../../../entity/page-builder.entity';
import { Page } from '../../../entity/page.entity';


@Injectable()
export class PageService {
    logger = new Logger(PageService.name);

    constructor(
        @InjectRepository(Page) private pageRepository: PageRepository,
        @InjectRepository(PageBuilder) private pageBuilderRepository: PageBuilderRepository,
    ) { }

    async findAndCount(options: FindManyOptions<PageDTO>): Promise<[PageDTO[], number]> {
        const [resultList, count] = await this.pageRepository
            .createQueryBuilder('pages')
            .leftJoinAndSelect('pages.page_category', 'page_category')
            .leftJoinAndSelect('pages.page_builder', 'page_builder')
            .leftJoinAndSelect('page_builder.page_component', 'page_component')
            .skip(options.skip)
            .take(options.take)
            .orderBy('pages.id', 'DESC')
            .getManyAndCount();
        const pageDTO: PageDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(page => pageDTO.push(PageMapper.fromEntityToDTO(page)));
        }
        return [pageDTO, count];
    }

    async findById(id: number): Promise<PageDTO | undefined> {
        const result = await this.pageRepository
            .createQueryBuilder('pages')
            .leftJoinAndSelect('pages.page_category', 'page_category')
            .leftJoinAndSelect('pages.page_builder', 'page_builder')
            .leftJoinAndSelect('page_builder.page_component', 'page_component')
            .where('pages.id = :id', { id: id })
            .getOne();
        return PageMapper.fromEntityToDTO(result);
    }

    async save(pageDTO: PageDTO, creator?: number): Promise<PageDTO | undefined> {
        try {
            const entity = PageMapper.fromDTOtoEntity(pageDTO);
            if (creator) {
                if (!entity.created_by) {
                    entity.created_by = creator;
                }
                entity.updated_by = creator;
            }
            const page: any = this.pageRepository.create(entity);
            // Safely handle page_builder if it exists
            if (Array.isArray(pageDTO.page_builder)) {
                page.page_builder = pageDTO.page_builder.map(pb => this.pageBuilderRepository.create(pb));
            }
            const result = await this.pageRepository.save(page);
            return await this.findById(result.id);
        } catch (error) {
            throw new HttpException(error?.message ?? 'Page is already exists', HttpStatus.BAD_REQUEST);
        }
    }

    async update(pageDTO: PageDTO, id: number, updater?: number): Promise<PageDTO | undefined> {
        const entity = PageMapper.fromDTOtoEntity(pageDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        entity.id = id;
        const result = await this.pageRepository.save(entity);
        return await this.findById(result.id);
    }

    async deleteById(id: number): Promise<PageDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('Page is not found!', HttpStatus.NOT_FOUND);
        }
        await this.pageRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('Page cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }

}
