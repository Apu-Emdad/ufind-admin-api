/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';

import { ENTITY_MEMBER_INFO_APPLY } from '../shared/constant/database.constant';

import { BaseMemberInfoEntity } from './base.member-info.entity';
import { HouseholdInfoApply } from './household-Info-apply.entity';

/**
 * A MemberInfoApply.
 */
@Entity(ENTITY_MEMBER_INFO_APPLY)
export class MemberInfoApply extends BaseMemberInfoEntity {
    @Column({ nullable: true, unique: true })
    live_data_uuid?: string;

    @Column({ nullable: true })
    household_info_apply_uuid?: string;

    @ManyToOne(() => HouseholdInfoApply, (householdInfo: HouseholdInfoApply) => householdInfo.live_data_uuid)
    @JoinColumn({ name: 'household_info_uuid', referencedColumnName: 'live_data_uuid' })
    household_info_apply?: HouseholdInfoApply;
}
