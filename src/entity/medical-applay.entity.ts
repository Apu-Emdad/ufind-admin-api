/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column } from 'typeorm';

import { ENTITY_MEDICAL_APPLAY } from '../shared/constant/database.constant';
import { BaseMedicalEntity } from './base.medical.entity';

/**
 * A Medical.
 */
@Entity(ENTITY_MEDICAL_APPLAY)
export class MedicalApplay extends BaseMedicalEntity {
    @Column({ nullable: true, unique: true })
    live_data_id?: string;
}
