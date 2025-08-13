import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { FindManyOptions } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { GramaDTO } from './dto/grama.dto';

import { GramaRepository } from './repository/grama.repository';

import { GramaMapper } from './mapper/grama.mapper';

import { GeoGrama } from '../../../entity/geo.grama.entity';


@Injectable()
export class GramaService {
    logger = new Logger(GramaService.name);

    constructor(@InjectRepository(GeoGrama) private gramaRepository: GramaRepository) { }

    async findAndCount(options: FindManyOptions<GramaDTO>): Promise<[GramaDTO[], number]> {
        const [resultList, count] = await this.gramaRepository.findAndCount(options);
        const upazilaDTO: GramaDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(upazila => upazilaDTO.push(GramaMapper.fromEntityToDTO(upazila)));
        }
        return [upazilaDTO, count];
    }

    async findAllByProvinceANDDistrictWithDsDivisionId(geo_province_id: number, geo_district_id: number, geo_ds_division_id: number): Promise<GramaDTO[]> {
        const resultList = await this.gramaRepository.find(
            {
                select: ['id', 'name', 'longitude', 'latitude', 'translate_code'],
                where: {
                    geo_province_id: geo_province_id,
                    geo_district_id: geo_district_id,
                    geo_ds_division_id: geo_ds_division_id,
                    is_active: true,
                    is_deleted: false,
                },
            });
        const divisionDTO: GramaDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(division => divisionDTO.push(GramaMapper.fromEntityToDTO(division)));
        }
        return divisionDTO;
    }

    async findById(id: number): Promise<GramaDTO | undefined> {
        const result = await this.gramaRepository.findOne({ where: { id } });
        return GramaMapper.fromEntityToDTO(result);
    }

    async save(UpazilaDTO: GramaDTO, creator?: number): Promise<GramaDTO | undefined> {
        try {
            const entity = GramaMapper.fromDTOtoEntity(UpazilaDTO);
            if (creator) {
                if (!entity.created_by) {
                    entity.created_by = creator;
                }
                entity.updated_by = creator;
            }
            const result = await this.gramaRepository.save(entity);

            return GramaMapper.fromEntityToDTO(result);
        } catch (error) {
            throw new HttpException('Upazila is already exists', HttpStatus.BAD_REQUEST);
        }
    }

    async update(UpazilaDTO: GramaDTO, id: number, updater?: number): Promise<GramaDTO | undefined> {
        const entity = GramaMapper.fromDTOtoEntity(UpazilaDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        entity.id = id;
        const result = await this.gramaRepository.save(entity);
        const role = GramaMapper.fromEntityToDTO(result);
        return role;
    }

    async deleteById(id: number): Promise<GramaDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('Upazila is not found!', HttpStatus.NOT_FOUND);
        }
        await this.gramaRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('Upazila cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }

    async searchNearby(lat: number, lon: number, radius: number): Promise<GeoGrama[]> {
        const query = `
          SELECT *, 
          (6371 * acos(cos(radians(?)) * cos(radians(latitude)) * cos(radians(longitude) - radians(?)) + sin(radians(?)) * sin(radians(latitude)))) AS distance 
          FROM upazilas
          HAVING distance <= ?
          ORDER BY distance;
        `;
        return this.gramaRepository.query(query, [lat, lon, lat, radius]);
    }
}
