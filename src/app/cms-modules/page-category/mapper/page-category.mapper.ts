

import { PageCategoryDTO } from '../dto/page-category.dto';

import { PageCategory } from '../../../../entity/page-category.entity';

/**
 * A Category mapper object.
 */
export class CategoryMapper {
    static fromDTOtoEntity(entityDTO: PageCategoryDTO): PageCategory {
        if (!entityDTO) {
            return;
        }
        const entity = new PageCategory();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: PageCategory): PageCategoryDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new PageCategory();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
