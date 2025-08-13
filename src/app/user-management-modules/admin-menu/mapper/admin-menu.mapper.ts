import { AdminMenu } from '../../../../entity/admin-menu.entity';

import { AdminMenuDTO } from '../dto/admin-menu.dto';
/**
 * A Admin Menu mapper object.
 */
export class AdminMenuMapper {
    static fromDTOtoEntity(entityDTO: AdminMenuDTO): AdminMenu {
        if (!entityDTO) {
            return;
        }
        const entity = new AdminMenu();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach((field) => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: AdminMenu): AdminMenuDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new AdminMenuDTO();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach((field) => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
