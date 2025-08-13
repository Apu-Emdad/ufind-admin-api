/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, JoinColumn, ManyToOne } from 'typeorm';

import { ENTITY_MEMBER_INFO } from '../shared/constant/database.constant';
import { BaseMemberInfoEntity } from './base.member-info.entity';
import { HouseholdInfo } from './household-Info.entity';

/**
 * A MemberInfo.
 */
@Entity(ENTITY_MEMBER_INFO)
export class MemberInfo extends BaseMemberInfoEntity {

  @ManyToOne(() => HouseholdInfo, (householdInfo: HouseholdInfo) => householdInfo.uuid)
  @JoinColumn({ name: 'household_info_uuid', referencedColumnName: 'uuid' })
  household_info?: HouseholdInfo;

}
