

import { I18nLocaleOptionDTO } from '../dto/i18n-locale-option.dto';

import { I18nLocaleOptions } from '../../../../entity/i18n-locale-option.entity';

/**
 * A I18nLocaleOptionMapper mapper object.
 */
export class I18nLocaleOptionMapper {
    static fromDTOtoEntity(entityDTO: I18nLocaleOptionDTO): I18nLocaleOptions {
        if (!entityDTO) {
            return;
        }
        const entity = new I18nLocaleOptions();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: I18nLocaleOptions): I18nLocaleOptionDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new I18nLocaleOptionDTO();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
