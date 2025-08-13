/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, OneToMany } from 'typeorm';

import { ENTITY_HOUSEHOLD_INFO } from '../shared/constant/database.constant';
import { BaseHouseholdInfoEntity } from './base.household-Info.entity';
import { MemberInfo } from './member-info.entity';
import { MemberInfoApply } from './member-info-apply.entity';

/**
 * A HouseholdInfo.
 */
@Entity(ENTITY_HOUSEHOLD_INFO)
export class HouseholdInfo extends BaseHouseholdInfoEntity {

  @OneToMany(() => MemberInfo, (member_info: MemberInfo) => member_info.household_info, {
    cascade: true,
    eager: true,
    onDelete: 'CASCADE',
  })
  member_info?: MemberInfo[];
}
