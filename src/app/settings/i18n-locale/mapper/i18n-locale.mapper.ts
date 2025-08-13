

import { I18nLocaleDTO } from '../dto/i18n-locale.dto';

import { I18nLocale } from '../../../../entity/i18n-locale.entity';

/**
 * A I18nLocaleMapper mapper object.
 */
export class I18nLocaleMapper {
    static fromDTOtoEntity(entityDTO: I18nLocaleDTO): I18nLocale {
        if (!entityDTO) {
            return;
        }
        const entity = new I18nLocale();
        const fields = Object.getOwnPropertyNames(entityDTO);
        fields.forEach(field => {
            entity[field] = entityDTO[field];
        });
        return entity;
    }

    static fromEntityToDTO(entity: I18nLocale): I18nLocaleDTO {
        if (!entity) {
            return;
        }
        const entityDTO = new I18nLocaleDTO();

        const fields = Object.getOwnPropertyNames(entity);

        fields.forEach(field => {
            entityDTO[field] = entity[field];
        });

        return entityDTO;
    }
}
