/* eslint-disable @typescript-eslint/no-unused-vars */
import { Column, Entity, OneToMany } from 'typeorm';

import { ENTITY_HOUSEHOLD_INFO_APPLY } from '../shared/constant/database.constant';
import { BaseHouseholdInfoEntity } from './base.household-Info.entity';
import { MemberInfoApply } from './member-info-apply.entity';

/**
 * A HouseholdInfoApply.
 */
@Entity(ENTITY_HOUSEHOLD_INFO_APPLY)
export class HouseholdInfoApply extends BaseHouseholdInfoEntity {
  @Column({ nullable: true, unique: true })
  live_data_uuid?: string;

  @OneToMany(() => MemberInfoApply, (member_info: MemberInfoApply) => member_info.household_info_apply, {
    cascade: true,
    eager: true,
    onDelete: 'CASCADE',
  })
  member_info_apply?: MemberInfoApply[];
}
