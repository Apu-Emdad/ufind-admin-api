import { UserDTO } from "../dto/user.dto";

import { User } from "../../../../entity/user.entity";

/**
 * A User mapper object.
 */
export class UserMapper {
    static fromDTOtoEntity(entityDTO: UserDTO): User {
        if (!entityDTO) {
            return;
        }
        const entity = new User();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: User): UserDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new UserDTO();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
