

import { ProvinceDTO } from '../dto/province.dto';

import { GeoProvince } from '../../../../entity/geo.province.entity';

/**
 * A Province mapper object.
 */
export class ProvinceMapper {
    static fromDTOtoEntity(entityDTO: ProvinceDTO): GeoProvince {
        if (!entityDTO) {
            return;
        }
        const entity = new GeoProvince();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: GeoProvince): ProvinceDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new GeoProvince();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
