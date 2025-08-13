

import { PageComponentDTO } from '../dto/page-component.dto';

import { PageComponent } from '../../../../entity/page-component.entity';

/**
 * A PageComponent mapper object.
 */
export class PageComponentMapper {
    static fromDTOtoEntity(entityDTO: PageComponentDTO): PageComponent {
        if (!entityDTO) {
            return;
        }
        const entity = new PageComponent();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: PageComponent): PageComponentDTO {
        if (!entity) {
            return;
        }
        entity.attributes = entity.attributes ? JSON.parse(entity.attributes) : {}
        const entityDTO = new PageComponent();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
