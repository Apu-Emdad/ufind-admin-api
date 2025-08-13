/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity } from 'typeorm';

import { ENTITY_MEDICAL } from '../shared/constant/database.constant';
import { BaseMedicalEntity } from './base.medical.entity';

/**
 * A Medical.
 */
@Entity(ENTITY_MEDICAL)
export class Medical extends BaseMedicalEntity {

}
