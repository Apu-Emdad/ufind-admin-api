import { UserApplayDTO } from "../dto/user-applay.dto";

import { User } from "../../../../entity/user.entity";

/**
 * A User mapper object.
 */
export class UserApplayMapper {
    static fromDTOtoEntity(entityDTO: UserApplayDTO): User {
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

    static fromEntityToDTO(entity: User): UserApplayDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new UserApplayDTO();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
