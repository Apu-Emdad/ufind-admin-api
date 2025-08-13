import { Admin } from '../../../../entity/admin.entity';

import { AdminDTO } from '../dto/admin.dto';

/**
 * An Admin mapper object.
 */
export class AdminMapper {
    static fromDTOtoEntity(userDTO: AdminDTO): Admin {
        if (!userDTO) {
            return;
        }
        const user = new Admin();
        const fields = Object.getOwnPropertyNames(userDTO);
        fields.forEach(field => {
            user[field] = userDTO[field];
        });
        return user;
    }

    static fromEntityToDTO(user: Admin): AdminDTO {
        if (!user) {
            return;
        }
        const userDTO = new AdminDTO();

        const fields = Object.getOwnPropertyNames(user);

        fields.forEach(field => {
            userDTO[field] = user[field];
        });

        return userDTO;
    }
}
