import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { FindManyOptions } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { DsDivisionionDTO } from './dto/ds-division.dto';

import { DsDivisionRepository } from './repository/ds-division.repository';

import { DsDivisionMapper } from './mapper/ds-division.mapper';

import { GeoDsDivision } from '../../../entity/geo.ds-division.entity';


@Injectable()
export class DsDivisionService {
    logger = new Logger(DsDivisionService.name);

    constructor(@InjectRepository(GeoDsDivision) private dsDvisionRepository: DsDivisionRepository) { }

    async findAndCount(options: FindManyOptions<DsDivisionionDTO>): Promise<[DsDivisionionDTO[], number]> {
        const [resultList, count] = await this.dsDvisionRepository.findAndCount(options);
        const upazilaDTO: DsDivisionionDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(upazila => upazilaDTO.push(DsDivisionMapper.fromEntityToDTO(upazila)));
        }
        return [upazilaDTO, count];
    }

    async findAllByProvinceWithDistrictId(geo_province_id: number, geo_district_id: number): Promise<DsDivisionionDTO[]> {
        const resultList = await this.dsDvisionRepository.find(
            {
                select: ['id', 'name', 'longitude', 'latitude', 'translate_code'],
                where: {
                    geo_province_id: geo_province_id,
                    geo_district_id: geo_district_id,
                    is_active: true,
                    is_deleted: false,
                },
            });
        const divisionDTO: DsDivisionionDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(division => divisionDTO.push(DsDivisionMapper.fromEntityToDTO(division)));
        }
        return divisionDTO;
    }

    async findById(id: number): Promise<DsDivisionionDTO | undefined> {
        const result = await this.dsDvisionRepository.findOne({ where: { id } });
        return DsDivisionMapper.fromEntityToDTO(result);
    }

    async save(UpazilaDTO: DsDivisionionDTO, creator?: number): Promise<DsDivisionionDTO | undefined> {
        try {
            const entity = DsDivisionMapper.fromDTOtoEntity(UpazilaDTO);
            if (creator) {
                if (!entity.created_by) {
                    entity.created_by = creator;
                }
                entity.updated_by = creator;
            }
            const result = await this.dsDvisionRepository.save(entity);

            return DsDivisionMapper.fromEntityToDTO(result);
        } catch (error) {
            throw new HttpException('Upazila is already exists', HttpStatus.BAD_REQUEST);
        }
    }

    async update(UpazilaDTO: DsDivisionionDTO, id: number, updater?: number): Promise<DsDivisionionDTO | undefined> {
        const entity = DsDivisionMapper.fromDTOtoEntity(UpazilaDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        entity.id = id;
        const result = await this.dsDvisionRepository.save(entity);
        const role = DsDivisionMapper.fromEntityToDTO(result);
        return role;
    }

    async deleteById(id: number): Promise<DsDivisionionDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('Upazila is not found!', HttpStatus.NOT_FOUND);
        }
        await this.dsDvisionRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('Upazila cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }

    async searchNearby(lat: number, lon: number, radius: number): Promise<GeoDsDivision[]> {
        const query = `
          SELECT *, 
          (6371 * acos(cos(radians(?)) * cos(radians(latitude)) * cos(radians(longitude) - radians(?)) + sin(radians(?)) * sin(radians(latitude)))) AS distance 
          FROM upazilas
          HAVING distance <= ?
          ORDER BY distance;
        `;
        return this.dsDvisionRepository.query(query, [lat, lon, lat, radius]);
    }
}
