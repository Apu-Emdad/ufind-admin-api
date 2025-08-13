/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity } from 'typeorm';

import { ENTITY_GENERAL_INFO } from '../shared/constant/database.constant';

import { BaseGeneralInfoEntity } from './base.general-info.entity';

/**
 * A GeneralInfo.
 */
@Entity(ENTITY_GENERAL_INFO)
export class GeneralInfo extends BaseGeneralInfoEntity {

}
