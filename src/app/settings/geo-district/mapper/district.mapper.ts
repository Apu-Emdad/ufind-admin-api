

import { DistrictDTO } from '../dto/district.dto';

import { GeoDistrict } from '../../../../entity/geo.district.entity';

/**
 * A District mapper object.
 */
export class DistrictMapper {
    static fromDTOtoEntity(entityDTO: DistrictDTO): GeoDistrict {
        if (!entityDTO) {
            return;
        }
        const entity = new GeoDistrict();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: GeoDistrict): DistrictDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new GeoDistrict();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
