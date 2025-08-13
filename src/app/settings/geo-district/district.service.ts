import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { FindManyOptions } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { DistrictDTO } from './dto/district.dto';

import { DistrictRepository } from './repository/district.repository';

import { DistrictMapper } from './mapper/district.mapper';

import { GeoDistrict } from '../../../entity/geo.district.entity';


@Injectable()
export class DistrictService {
    logger = new Logger(DistrictService.name);

    constructor(@InjectRepository(GeoDistrict) private districtRepository: DistrictRepository) { }

    async findAndCount(options: FindManyOptions<DistrictDTO>): Promise<[DistrictDTO[], number]> {
        const [resultList, count] = await this.districtRepository.findAndCount(options);
        const districtDTO: DistrictDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(district => districtDTO.push(DistrictMapper.fromEntityToDTO(district)));
        }
        return [districtDTO, count];
    }

    async findAllByProvinceId(geo_province_id: number): Promise<DistrictDTO[]> {
        const resultList = await this.districtRepository.find(
            {
                select: ['id', 'name', 'longitude', 'latitude', 'translate_code'],
                where: {
                    geo_province_id: geo_province_id,
                    is_active: true,
                    is_deleted: false,
                },
            });
        const provinceDTO: DistrictDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(province => provinceDTO.push(DistrictMapper.fromEntityToDTO(province)));
        }
        return provinceDTO;
    }

    async findById(id: number): Promise<DistrictDTO | undefined> {
        const result = await this.districtRepository.findOne({ where: { id } });
        return DistrictMapper.fromEntityToDTO(result);
    }

    async save(DistrictDTO: DistrictDTO, creator?: number): Promise<DistrictDTO | undefined> {
        try {
            const entity = DistrictMapper.fromDTOtoEntity(DistrictDTO);
            if (creator) {
                if (!entity.created_by) {
                    entity.created_by = creator;
                }
                entity.updated_by = creator;
            }
            const result = await this.districtRepository.save(entity);

            return DistrictMapper.fromEntityToDTO(result);
        } catch (error) {
            throw new HttpException('District is already exists', HttpStatus.BAD_REQUEST);
        }
    }

    async update(DistrictDTO: DistrictDTO, id: number, updater?: number): Promise<DistrictDTO | undefined> {
        const entity = DistrictMapper.fromDTOtoEntity(DistrictDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        entity.id = id;
        const result = await this.districtRepository.save(entity);
        const role = DistrictMapper.fromEntityToDTO(result);
        return role;
    }

    async deleteById(id: number): Promise<DistrictDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('District is not found!', HttpStatus.NOT_FOUND);
        }
        await this.districtRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('District cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }

    async searchNearby(lat: number, lon: number, radius: number): Promise<GeoDistrict[]> {
        const query = `
          SELECT *, 
          (6371 * acos(cos(radians(?)) * cos(radians(latitude)) * cos(radians(longitude) - radians(?)) + sin(radians(?)) * sin(radians(latitude)))) AS distance 
          FROM districts
          HAVING distance <= ?
          ORDER BY distance;
        `;
        return this.districtRepository.query(query, [lat, lon, lat, radius]);
    }
}
