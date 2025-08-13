/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column } from 'typeorm';

import { BaseGeneralInfoEntity } from './base.general-info.entity';

import { ENTITY_GENERAL_INFO_APPLAY } from '../shared/constant/database.constant';

/**
 * A GeneralInfo.
 */
@Entity(ENTITY_GENERAL_INFO_APPLAY)
export class GeneralInfoApplay extends BaseGeneralInfoEntity {
    @Column({ nullable: true, unique: true })
    live_data_id?: string;
}
