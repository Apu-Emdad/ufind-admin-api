import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { FindManyOptions } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { PageComponentDTO } from './dto/page-component.dto';

import { PageComponentRepository } from './repository/page-component.repository';
import { PageComponent } from '../../../entity/page-component.entity';

import { PageComponentMapper } from './mapper/page-component.mapper';

@Injectable()
export class PageComponentService {
    logger = new Logger('PageComponentService');

    constructor(@InjectRepository(PageComponent) private pageComponentRepository: PageComponentRepository) { }

    async findAndCount(options: FindManyOptions<PageComponentDTO>): Promise<[PageComponentDTO[], number]> {
        const [resultList, count] = await this.pageComponentRepository.findAndCount(options);
        const pageComponentDTO: PageComponentDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(pageComponent => pageComponentDTO.push(PageComponentMapper.fromEntityToDTO(pageComponent)));
        }
        return [pageComponentDTO, count];
    }

    async findById(id: number): Promise<PageComponentDTO | undefined> {
        const result = await this.pageComponentRepository.findOne({ where: { id } });
        return PageComponentMapper.fromEntityToDTO(result);
    }

    async save(pageComponentDTO: PageComponentDTO, creator?: number): Promise<PageComponentDTO | undefined> {
        const entity = PageComponentMapper.fromDTOtoEntity(pageComponentDTO);
        if (creator) {
            if (!entity.created_by) {
                entity.created_by = creator;
            }
            entity.updated_by = creator;
        }
        const result = await this.pageComponentRepository.save(entity);

        return PageComponentMapper.fromEntityToDTO(result);
    }

    async update(roleDTO: PageComponentDTO, id: number, updater?: number): Promise<PageComponentDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('PageComponent is not found!', HttpStatus.NOT_FOUND);
        }
        const entity = PageComponentMapper.fromDTOtoEntity(roleDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        entity.id = id;
        const result = await this.pageComponentRepository.save(entity);
        const role = PageComponentMapper.fromEntityToDTO(result);
        return role;
    }

    async deleteById(id: number): Promise<PageComponentDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('PageComponent is not found!', HttpStatus.NOT_FOUND);
        }
        await this.pageComponentRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('PageComponent cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }

}
