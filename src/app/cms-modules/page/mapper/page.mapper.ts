

import { PageDTO } from '../dto/page.dto';

import { Page } from '../../../../entity/page.entity';

/**
 * A Page mapper object.
 */
export class PageMapper {
    static fromDTOtoEntity(entityDTO: PageDTO): Page {
        if (!entityDTO) {
            return;
        }
        const entity = new Page();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: Page): PageDTO {
        if (!entity) {
            return;
        }
        entity.attributes = entity.attributes ? JSON.parse(entity.attributes) : {}
        const entityDTO = new PageDTO();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
