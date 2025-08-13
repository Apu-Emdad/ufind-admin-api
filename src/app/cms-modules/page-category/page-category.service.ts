import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { FindManyOptions } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { PageCategoryDTO } from './dto/page-category.dto';

import { PageCategoryRepository } from './repository/page-category.repository';

import { CategoryMapper } from './mapper/page-category.mapper';

import { PageCategory } from '../../../entity/page-category.entity';


@Injectable()
export class PageCategoryService {
    logger = new Logger(PageCategoryService.name);

    constructor(@InjectRepository(PageCategory) private categoryRepository: PageCategoryRepository) { }

    async findAndCount(options: FindManyOptions<PageCategoryDTO>): Promise<[PageCategoryDTO[], number]> {
        const [resultList, count] = await this.categoryRepository.findAndCount(options);
        const categoryDTO: PageCategoryDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(category => categoryDTO.push(CategoryMapper.fromEntityToDTO(category)));
        }
        return [categoryDTO, count];
    }

    async findById(id: number): Promise<PageCategoryDTO | undefined> {
        const result = await this.categoryRepository.findOne({ where: { id } });
        return CategoryMapper.fromEntityToDTO(result);
    }

    async save(pageCategoryDTO: PageCategoryDTO, creator?: number): Promise<PageCategoryDTO | undefined> {
        const entity = CategoryMapper.fromDTOtoEntity(pageCategoryDTO);
        if (creator) {
            if (!entity.created_by) {
                entity.created_by = creator;
            }
            entity.updated_by = creator;
        }
        const result = await this.categoryRepository.save(entity);

        return CategoryMapper.fromEntityToDTO(result);
    }

    async update(pageCategoryDTO: PageCategoryDTO, id: number, updater?: number): Promise<PageCategoryDTO | undefined> {
        const entity = CategoryMapper.fromDTOtoEntity(pageCategoryDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        entity.id = id;
        const result = await this.categoryRepository.save(entity);
        const role = CategoryMapper.fromEntityToDTO(result);
        return role;
    }

    async deleteById(id: number): Promise<PageCategoryDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('Category is not found!', HttpStatus.NOT_FOUND);
        }
        await this.categoryRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('Category cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }

}
