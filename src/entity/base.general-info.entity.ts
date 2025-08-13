/* eslint-disable @typescript-eslint/no-unused-vars */
import { Column, Index, JoinColumn, OneToOne, ManyToOne } from 'typeorm';
import { Transform } from 'class-transformer';

import { BaseEntity } from './base/base.entity';

import { MerchantUser } from './merchant-user.entity';
import { User } from './user.entity';
import { DateTimeConvert } from '../shared/convert/date-time-convert';


export class BaseGeneralInfoEntity extends BaseEntity {
    @Column({ nullable: true, unique: true })
    uuid?: string;

    @Column({ nullable: true })
    geo_province_id?: number;

    @Column({ nullable: true })
    geo_district_id?: number;

    @Column({ nullable: true })
    geo_ds_division_id?: number;

    @Column({ nullable: true })
    geo_grama_id?: number;

    @Column({ nullable: true })
    hh_number?: string;

    @Column({ nullable: true })
    updater_uuid?: string;

    @Column({ nullable: true, default: 0 })
    data_approval_status?: number;

    @Column({ nullable: true, default: 0 })
    data_submit_status?: number;

    // @Column({ nullable: true })
    // live_data_id?: string;

    @Column({ nullable: true })
    ui_created_at?: string;

    @Column({ nullable: true })
    ui_updated_at?: string;

    @Column({ nullable: true })
    total_hh_count?: string;

    @Column({ nullable: true, default: 0 })
    is_hh_head?: number;

    @Column({ nullable: true })
    family_role?: string;

    @Column({ nullable: true })
    qr_code?: string;

    @Column({ nullable: true })
    family_members_count?: string;

    @Column({ nullable: true })
    family_data_collected?: string;

    @Column({ nullable: true })
    member_serial_no?: string;

    @Column({ nullable: true })
    relationship?: string;

    // @Column({ nullable: true })
    // full_name?: string;

    // @Column({ nullable: true })
    // gender?: string;

    @Column({ nullable: true })
    marital_status?: string;

    @Column({ type: 'date', nullable: true })
    @Transform(({ value }) => {
        if (value) {
            return DateTimeConvert.getFormat(value);
        } else {
            return null
        }
    })
    dob?: Date;

    // @Column({ nullable: true })
    // mobile_no?: string;

    // @Column({ nullable: true })
    // id_card_no?: string;

    @Column({ nullable: true })
    family_with_parents_info?: string;

    @Column({ nullable: true })
    member_img_url?: string;

    @Column({ nullable: true })
    member_file_name?: string;

    @Column({ nullable: true })
    member_file_type?: string;

    @Column({ nullable: true })
    member_file_date?: string;

    @Column({ nullable: true })
    id_front_img_url?: string;

    @Column({ nullable: true })
    id_front_file_name?: string;

    @Column({ nullable: true })
    id_front_file_type?: string;

    @Column({ nullable: true })
    id_front_file_date?: string;

    @Column({ nullable: true })
    id_back_img_url?: string;

    @Column({ nullable: true })
    id_back_file_name?: string;

    @Column({ nullable: true })
    id_back_file_type?: string;

    @Column({ nullable: true })
    id_back_file_date?: string;

    @Column({ nullable: true })
    beneficiary_other_id?: number;


    // old field db

    @Column({ nullable: true, length: 50 })
    hh_head_name?: string;

    @Column({ nullable: true, length: 10 })
    hh_head_gender?: string;

    @Column({ nullable: true, length: 50 })
    hh_head_nic_number?: string;

    @Column({ nullable: true })
    beneficiary_name?: string;

    @Column({ nullable: true })
    contact_number?: string;

    // @Column({ nullable: true, length: 50 })
    // family_role?: string;

    @Column({ nullable: true, length: 10 })
    beneficiary_gender?: string;

    @Column({ nullable: true })
    beneficiary_id?: number;

    @Column({ nullable: true })
    beneficiary_nic_number?: string;

    @Column({ nullable: true })
    @Index()
    user_id?: number;

    @Column({ nullable: true })
    @Index()
    beneficiary_uuid?: string;

    @OneToOne(() => User, (user: User) => user.id)
    @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
    user?: User

    @Column({ nullable: true })
    @Index()
    merchant_user_id?: number;

    @ManyToOne(() => MerchantUser, (merchant_user: MerchantUser) => merchant_user.id)
    @JoinColumn({ name: 'merchant_user_id', referencedColumnName: 'id' })
    merchant_user?: MerchantUser;

    @Column({ nullable: true })
    comment?: string;

    // @Column({ nullable: true, unique: true })
    // uuid?: string;

    // @Column({ nullable: true })
    // geo_province_id?: number;

    // @Column({ nullable: true })
    // geo_district_id?: number;

    // @Column({ nullable: true })
    // geo_ds_division_id?: number;

    // @Column({ nullable: true })
    // geo_grama_id?: number;

    // @Column({ nullable: true })
    // hh_number?: string;

    // @Column({ nullable: true, length: 50 })
    // hh_head_name?: string;

    // @Column({ nullable: false })
    // is_hh_head?: number;

    // @Column({ nullable: true, length: 10 })
    // hh_head_gender?: string;

    // @Column({ nullable: true, length: 50 })
    // hh_head_nic_number?: string;

    // @Column({ nullable: true })
    // beneficiary_name?: string;

    // @Column({ nullable: true })
    // contact_number?: string;

    // @Column({ nullable: true, length: 50 })
    // family_role?: string;

    // @Column({ nullable: true, length: 10 })
    // beneficiary_gender?: string;

    // @Column({ nullable: true })
    // beneficiary_id?: number;

    // @Column({ nullable: true })
    // beneficiary_nic_number?: string;

    // @Column({ nullable: true })
    // beneficiary_nic_file_front?: string;

    // @Column({ nullable: true })
    // beneficiary_nic_url_front?: string;

    // @Column({ nullable: true })
    // beneficiary_nic_file_back?: string;

    // @Column({ nullable: true })
    // beneficiary_nic_url_back?: string;

    // @Column({ nullable: true })
    // beneficiary_other_id?: number;

    // @Column({ nullable: true })
    // disabilities_for_hh_breadwinners?: string;

    // @Column({ nullable: true })
    // disabilities_for_breadwinners?: string;

    // @Column({ nullable: true })
    // disabilities_for_hh?: string;

    // @Column({ nullable: true })
    // female_adult_member?: number;

    // @Column({ nullable: true })
    // male_adult_member?: number;

    // @Column({ nullable: true })
    // infant?: number;

    // @Column({ nullable: true })
    // toddler?: number;

    // @Column({ nullable: true })
    // female_elderly_member?: number;

    // @Column({ nullable: true })
    // male_elderly_member?: number;

    // @Column({ nullable: true })
    // school_age_childern_girls?: number;

    // @Column({ nullable: true })
    // school_age_childern_boys?: number;

    // @Column({ nullable: true })
    // edu_status_hh_member?: string;

    // @Column({ nullable: true })
    // ssn_beneficiariy?: string;

    // @Column({ nullable: true })
    // samurdhi?: string;

    // @Column({ nullable: true })
    // energy_used_for_cooking?: string;

    // @Column({ nullable: true })
    // follow_strategies_to_cover_household_expenditure?: string;

    // @Column({ nullable: true })
    // sold_hh_assets?: string;

    // @Column({ nullable: true })
    // food?: number;

    // @Column({ nullable: true })
    // non_food?: number;

    // @Column({ nullable: true })
    // shelter?: number;

    // @Column({ nullable: true })
    // water?: number;

    // @Column({ nullable: true })
    // health?: number;

    // @Column({ nullable: true })
    // other_needs?: number;

    // @Column({ nullable: true })
    // less_expensive_foods?: number;

    // @Column({ nullable: true })
    // borrow_food?: number;

    // @Column({ nullable: true })
    // limit_portion_size?: number;

    // @Column({ nullable: true })
    // restrict_consumption_by_adults?: number;

    // @Column({ nullable: true })
    // reduce_meals?: number;

    // @Column({ nullable: true })
    // reduce_csi_score?: number;

    // @Column({ nullable: true })
    // current_source_of_food?: string;

    // @Column({ nullable: true })
    // dob?: string;

    @Column({ nullable: true })
    address?: string;

    // @Column({ nullable: true })
    // image_url?: string;

    // @Column({ nullable: true })
    // @Index()
    // user_id?: number;

    // @Column({ nullable: true })
    // @Index()
    // beneficiary_uuid?: string;

    // @OneToOne(() => User, (user: User) => user.id)
    // @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
    // user?: User

    // @Column({ nullable: true })
    // @Index()
    // merchant_user_id?: number;

    // @ManyToOne(() => MerchantUser, (merchant_user: MerchantUser) => merchant_user.id)
    // @JoinColumn({ name: 'merchant_user_id', referencedColumnName: 'id' })
    // merchant_user?: MerchantUser;

    // @Column({ width: 1, default: 0 })
    // data_approval_status?: number;

    // @Column({ width: 1, default: 0 })
    // data_submit_status?: number;

    // @Column({ nullable: true })
    // higher_education?: string;

    // @Column({ nullable: true })
    // file_type?: string;

    // @Column({ nullable: true })
    // file_name?: string;

    // @Column({
    //     ...LONGTEXT as any, nullable: true,
    // })
    // @Transform(({ value }) => (value ? `${process.env.DOMAIN_URL}/api/v1/beneficiary/image/${value}` : null))
    // edu_img_url?: string;

    // @Column({ nullable: true })
    // total_hh_count?: string;

    // @Column({ nullable: true })
    // file_date?: string;

    // @Column({ nullable: true })
    // ui_created_at?: string;

    // @Column({ nullable: true })
    // ui_updated_at?: string;
}
