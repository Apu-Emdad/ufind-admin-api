

import { DsDivisionionDTO } from '../dto/ds-division.dto';

import { GeoDsDivision } from '../../../../entity/geo.ds-division.entity';

/**
 * A Upazila mapper object.
 */
export class DsDivisionMapper {
    static fromDTOtoEntity(entityDTO: DsDivisionionDTO): GeoDsDivision {
        if (!entityDTO) {
            return;
        }
        const entity = new GeoDsDivision();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: GeoDsDivision): DsDivisionionDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new GeoDsDivision();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
