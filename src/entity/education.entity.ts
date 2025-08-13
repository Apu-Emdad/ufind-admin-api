/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity } from 'typeorm';

import { ENTITY_EDUCATION } from '../shared/constant/database.constant';

import { BaseEducationEntity } from './base.education.entity';

/**
 * A GeneralInfo.
 */
@Entity(ENTITY_EDUCATION)
export class Education extends BaseEducationEntity {

}
