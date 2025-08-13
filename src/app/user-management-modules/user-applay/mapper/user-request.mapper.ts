import { UserRequestDTO } from "../dto/user-request.dto";

import { User } from "../../../../entity/user.entity";

/**
 * A User mapper object.
 */
export class UserRequesMapper {
    static fromDTOtoEntity(entityDTO: UserRequestDTO): User {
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

    static fromEntityToDTO(entity: User): UserRequestDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new UserRequestDTO();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
