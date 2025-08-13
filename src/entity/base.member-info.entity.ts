/* eslint-disable @typescript-eslint/no-unused-vars */
import { Column, Index, JoinColumn, ManyToOne } from 'typeorm';

import { BaseEntity } from './base/base.entity';
import { MerchantUser } from './merchant-user.entity';
import { User } from './user.entity';

/**
 * A MemberInfoEntity .
 */
export class BaseMemberInfoEntity extends BaseEntity {
    @Column({ nullable: true, unique: true })
    uuid?: string;

    @Column({ nullable: true })
    hh_number?: string;

    @Column({ nullable: true })
    updater_uuid?: string;

    @Column({ nullable: true })
    @Index()
    beneficiary_uuid?: string;

    // @Column({ nullable: true })
    // @Index()
    // user_id?: number;

    // @OneToOne(() => User, (user: User) => user.id)
    // @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
    // user?: User

    @Column({ nullable: true })
    household_info_uuid?: string;

    @Column({ nullable: true })
    @Index()
    merchant_user_id?: number;

    @ManyToOne(() => MerchantUser, (merchant_user: MerchantUser) => merchant_user.id)
    @JoinColumn({ name: 'merchant_user_id', referencedColumnName: 'id' })
    merchant_user?: MerchantUser;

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

    @Column({ nullable: true })
    data_collection_date?: string;

    @Column({ nullable: true })
    data_modification_date?: string;

    @Column({ nullable: true })
    data_verification_date?: string;

    @Column({ nullable: true })
    is_hh_head?: number;

    @Column({ nullable: true })
    family_role?: number;

    @Column({ nullable: true })
    nic_number?: string;

    @Column({ nullable: true })
    full_name?: string;

    @Column({ nullable: true })
    mobile_no?: string;

    @Column({ nullable: true })
    gender?: number;

    @Column({ nullable: true })
    dob?: string;

    @Column({ nullable: true })
    address?: string;

    @Column({ nullable: true })
    relationship?: string;

    @Column({ nullable: true })
    marital_status?: number;

    @Column({ nullable: true })
    occupation?: number;

    @Column({ nullable: true })
    serial_no?: string;

    @Column({ nullable: true })
    member_img_url?: string;

    @Column({ nullable: true })
    member_file_name?: string;

    @Column({ nullable: true })
    member_file_type?: string;

    @Column({ nullable: true })
    member_file_date?: string;

    @Column({ nullable: true })
    nic_front_img_url?: string;

    @Column({ nullable: true })
    nic_front_file_name?: string;

    @Column({ nullable: true })
    nic_front_file_type?: string;

    @Column({ nullable: true })
    nic_front_file_date?: string;

    @Column({ nullable: true })
    nic_back_img_url?: string;

    @Column({ nullable: true })
    nic_back_file_name?: string;

    @Column({ nullable: true })
    nic_back_file_type?: string;

    @Column({ nullable: true })
    nic_back_file_date?: string;

    @Column({ nullable: true })
    current_education?: number;

    @Column({ nullable: true })
    higher_education?: number;

    @Column({ nullable: true })
    vocational_education?: number;

    @Column({ nullable: true })
    education_img_url?: string;

    @Column({ nullable: true })
    education_file_name?: string;

    @Column({ nullable: true })
    education_file_type?: string;

    @Column({ nullable: true })
    education_file_date?: string;

    @Column({ nullable: true })
    professional_level?: string;

    @Column({ nullable: true })
    nature_of_job?: string;

    @Column({ nullable: true })
    department_of_job?: string;

    @Column({ nullable: true })
    department_of_job_others?: string;

    @Column({ nullable: true })
    received_walfare_assistance?: number;

    @Column({ nullable: true })
    walfare_type?: string;

    @Column({ nullable: true })
    bank_account_number?: string;

    @Column({ nullable: true })
    bank_account_title?: string;

    @Column({ nullable: true })
    branch_name?: string;

    @Column({ nullable: true })
    bank_name?: string;

    @Column({ nullable: true })
    bank_account_nominee?: string;

    @Column({ nullable: true })
    ownership?: string;

    @Column({ nullable: true })
    account_type?: string;

    @Column({ nullable: true })
    account_number_passbook?: string;

    @Column({ nullable: true })
    difficulties?: string;

    @Column({ nullable: true })
    extent_difficulty?: string;

    @Column({ nullable: true })
    member_disability?: number;

    @Column({ nullable: true })
    disability?: string;

    @Column({ nullable: true })
    chronic_illness?: number;

    @Column({ nullable: true })
    chronic_disease?: string;

    @Column({ nullable: true })
    kidney_disease?: number;

    @Column({ nullable: true })
    treatment_hospital_name?: string;

    @Column({ nullable: true })
    dialysis?: number;

    @Column({ nullable: true })
    medical_records_img_url?: string;

    @Column({ nullable: true })
    medical_records_file_name?: string;

    @Column({ nullable: true })
    medical_records_file_type?: string;

    @Column({ nullable: true })
    medical_records_file_date?: string;

    @Column({ nullable: true })
    dialysis_report_img_url?: string;

    @Column({ nullable: true })
    dialysis_report_file_name?: string;

    @Column({ nullable: true })
    dialysis_report_file_type?: string;

    @Column({ nullable: true })
    dialysis_report_file_date?: string;
}
