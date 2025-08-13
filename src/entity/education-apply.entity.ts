/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column } from 'typeorm';

import { ENTITY_EDUCATION_APPLAY } from '../shared/constant/database.constant';
import { BaseEducationEntity } from './base.education.entity';

/**
 * A Income.
 */
@Entity(ENTITY_EDUCATION_APPLAY)
export class EducationApplay extends BaseEducationEntity {
    @Column({ nullable: true, unique: true })
    live_data_id?: string;
}
