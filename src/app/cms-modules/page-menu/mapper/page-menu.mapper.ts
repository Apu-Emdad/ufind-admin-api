import { PageMenu } from '../../../../entity/page-menu.entity';

import { PageMenuDTO } from '../dto/page-menu.dto';
/**
 * A PageMenu mapper object.
 */
export class PageMenuMapper {
    static fromDTOtoEntity(entityDTO: PageMenuDTO): PageMenu {
        if (!entityDTO) {
            return;
        }
        const entity = new PageMenu();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach((field) => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: PageMenu): PageMenuDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new PageMenuDTO();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach((field) => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
