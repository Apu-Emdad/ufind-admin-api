import { MerchantUserDTO } from "../dto/merchant-user.dto";

import { MerchantUser } from "../../../../entity/merchant-user.entity";

/**
 * A MerchantUser mapper object.
 */
export class MerchantUserMapper {
    static fromDTOtoEntity(entityDTO: MerchantUserDTO): MerchantUser {
        if (!entityDTO) {
            return;
        }
        const entity = new MerchantUser();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: MerchantUser): MerchantUserDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new MerchantUserDTO();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
