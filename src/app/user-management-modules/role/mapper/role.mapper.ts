

import { RoleDTO } from '../dto/role.dto';

import { Role } from '../../../../entity/role.entity';

/**
 * A Role mapper object.
 */
export class RoleMapper {
    static fromDTOtoEntity(entityDTO: RoleDTO): Role {
        if (!entityDTO) {
            return;
        }
        const entity = new Role();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: Role): RoleDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new RoleDTO();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
