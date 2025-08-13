

import { GramaDTO } from '../dto/grama.dto';

import { GeoGrama } from '../../../../entity/geo.grama.entity';

/**
 * A Grama mapper object.
 */
export class GramaMapper {
    static fromDTOtoEntity(entityDTO: GramaDTO): GeoGrama {
        if (!entityDTO) {
            return;
        }
        const entity = new GeoGrama();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: GeoGrama): GramaDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new GeoGrama();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
