/* eslint-disable @typescript-eslint/no-unused-vars */
import { Column, Index, JoinColumn, ManyToOne } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { MerchantUser } from './merchant-user.entity';
import { User } from './user.entity';

/**
 * A Education.
 */
export class BaseEducationEntity extends BaseEntity {
    @Column({ nullable: true, unique: true })
    uuid?: string;

    @Column({ nullable: true })
    hh_number?: string;

    @Column({ nullable: true })
    current_education?: string;

    @Column({ nullable: true })
    higher_education?: string;

    @Column({ nullable: true })
    updater_uuid?: string;

    @Column({ nullable: true })
    general_info_uuid?: string;

    @Column({ nullable: true })
    file_type?: string;

    @Column({ nullable: true })
    file_name?: string;

    @Column({ nullable: true })
    edu_img_url?: string;

    @Column({ nullable: true })
    file_date?: string;

    @Column({ nullable: true })
    @Index()
    user_id?: number;

    @Column({ nullable: true })
    @Index()
    beneficiary_uuid?: string;

    @ManyToOne(() => User, (user: User) => user.id)
    @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
    user?: User

    @Column({ nullable: true })
    @Index()
    merchant_user_id?: number;

    @ManyToOne(() => MerchantUser, (merchant_user: MerchantUser) => merchant_user.id)
    @JoinColumn({ name: 'merchant_user_id', referencedColumnName: 'id' })
    merchant_user?: MerchantUser

    @Column({ width: 1, default: 0 })
    data_approval_status?: number;

    @Column({ width: 1, default: 0 })
    data_submit_status?: number;

    @Column({ nullable: true })
    ui_created_at?: string;

    @Column({ nullable: true })
    ui_updated_at?: string;

    @Column({ nullable: true })
    comment?: string;
}
