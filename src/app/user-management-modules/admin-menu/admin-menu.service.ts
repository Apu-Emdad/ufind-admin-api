import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOneOptions } from 'typeorm';

import { AdminMenuDTO } from './dto/admin-menu.dto';

import { AdminMenuMapper } from './mapper/admin-menu.mapper';

import { MenuRepository } from './repository/admin-menu.repository';

import { AdminMenu } from '../../../entity/admin-menu.entity';

@Injectable()
export class AdminMenuService {
    logger = new Logger('AdminMenuService');

    constructor(@InjectRepository(AdminMenu) private menuRepository: MenuRepository) { }

    async findById(id: number): Promise<AdminMenuDTO | undefined> {
        const result = await this.menuRepository.findOne({ where: { id } });
        return AdminMenuMapper.fromEntityToDTO(result);
    }

    async findByFields(options: FindOneOptions<AdminMenuDTO>): Promise<AdminMenuDTO | undefined> {
        const result = await this.menuRepository.findOne(options);
        return AdminMenuMapper.fromEntityToDTO(result);
    }

    async findAndCount(): Promise<[AdminMenuDTO[], number]> {
        return await this.menuRepository.findAndCount();
    }

    async save(menuDTO: AdminMenuDTO, creator?: number): Promise<AdminMenuDTO | undefined> {
        const entity = AdminMenuMapper.fromDTOtoEntity(menuDTO);
        if (creator) {
            if (!entity.created_by) {
                entity.created_by = creator;
            }
            entity.updated_by = creator;
        }
        const result = await this.menuRepository.save(entity);
        return AdminMenuMapper.fromEntityToDTO(result);
    }

    async update(menuDTO: AdminMenuDTO, id: number, updater?: number): Promise<AdminMenuDTO | undefined> {
        const entity = AdminMenuMapper.fromDTOtoEntity(menuDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        entity.id = id;
        const result = await this.menuRepository.save(entity);
        return AdminMenuMapper.fromEntityToDTO(result);
    }

    async deleteById(id: number): Promise<AdminMenuDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('Menu is not found!', HttpStatus.NOT_FOUND);
        }
        await this.menuRepository.delete(id);
        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('Menu cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }
}
