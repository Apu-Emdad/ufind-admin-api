import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { FindManyOptions } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { ProvinceDTO } from './dto/province.dto';

import { ProvinceRepository } from './repository/province.repository';

import { ProvinceMapper } from './mapper/province.mapper';
import { GeoProvince } from '../../../entity/geo.province.entity';


@Injectable()
export class ProvinceService {
    logger = new Logger(ProvinceService.name);

    constructor(@InjectRepository(GeoProvince) private divisionRepository: ProvinceRepository) { }

    async findAndCount(options: FindManyOptions<ProvinceDTO>): Promise<[ProvinceDTO[], number]> {
        const [resultList, count] = await this.divisionRepository.findAndCount(options);
        const divisionDTO: ProvinceDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(division => divisionDTO.push(ProvinceMapper.fromEntityToDTO(division)));
        }
        return [divisionDTO, count];
    }

    async findAll(): Promise<ProvinceDTO[]> {
        const resultList = await this.divisionRepository.find(
            {
                select: ['id', 'name', 'longitude', 'latitude', 'translate_code'],
                where: {
                    is_active: true,
                    is_deleted: false,
                },
            });
        const divisionDTO: ProvinceDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(division => divisionDTO.push(ProvinceMapper.fromEntityToDTO(division)));
        }
        return divisionDTO;
    }

    async findById(id: number): Promise<ProvinceDTO | undefined> {
        const result = await this.divisionRepository.findOne({ where: { id } });
        return ProvinceMapper.fromEntityToDTO(result);
    }

    async save(ProvinceDTO: ProvinceDTO, creator?: number): Promise<ProvinceDTO | undefined> {
        try {
            const entity = ProvinceMapper.fromDTOtoEntity(ProvinceDTO);
            if (creator) {
                if (!entity.created_by) {
                    entity.created_by = creator;
                }
                entity.updated_by = creator;
            }
            const result = await this.divisionRepository.save(entity);

            return ProvinceMapper.fromEntityToDTO(result);
        } catch (error) {
            throw new HttpException('Province name is already exists', HttpStatus.BAD_REQUEST);
        }
    }

    async update(ProvinceDTO: ProvinceDTO, id: number, updater?: number): Promise<ProvinceDTO | undefined> {
        const entity = ProvinceMapper.fromDTOtoEntity(ProvinceDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        entity.id = id;
        const result = await this.divisionRepository.save(entity);
        const role = ProvinceMapper.fromEntityToDTO(result);
        return role;
    }

    async deleteById(id: number): Promise<ProvinceDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('Province is not found!', HttpStatus.NOT_FOUND);
        }
        await this.divisionRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('Province cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }

    async searchNearby(lat: number, lon: number, radius: number): Promise<GeoProvince[]> {
        const query = `
          SELECT *, 
          (6371 * acos(cos(radians(?)) * cos(radians(latitude)) * cos(radians(longitude) - radians(?)) + sin(radians(?)) * sin(radians(latitude)))) AS distance 
          FROM divisions
          HAVING distance <= ?
          ORDER BY distance;
        `;
        return this.divisionRepository.query(query, [lat, lon, lat, radius]);
    }
}
