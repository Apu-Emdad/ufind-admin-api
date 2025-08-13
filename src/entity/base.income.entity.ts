/* eslint-disable @typescript-eslint/no-unused-vars */
import { Column, Index, OneToOne, JoinColumn, ManyToOne } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { MerchantUser } from './merchant-user.entity';
import { User } from './user.entity';

/**
 * A Income.
 */
export class BaseIncomeEntity extends BaseEntity {
    @Column({ nullable: true, unique: true })
    uuid?: string;

    @Column({ nullable: true })
    general_info_uuid?: string;

    @Column({ nullable: true })
    updater_uuid?: string;

    @Column({ nullable: true })
    ui_created_at?: string;

    @Column({ nullable: true })
    ui_updated_at?: string;

    @Column({ nullable: true })
    professional_level?: string;

    @Column({ nullable: true })
    nature_of_job?: string;

    @Column({ nullable: true })
    department_of_job?: string;

    @Column({ nullable: true })
    department_of_job_others?: string;

    @Column({ nullable: true, default: 0 })
    received_walfare_assistance?: number; // Yes/No

    @Column({ nullable: true })
    walfare_type?: string;

    @Column({ nullable: true })
    samurdhi_beneficiary?: string; // Yes/No

    @Column({ nullable: true })
    samurdhi_beneficiary_type?: string;

    @Column({ nullable: true })
    samurdhi_benefit_value?: string;

    @Column({ nullable: true })
    samurdhi_bank_account_no?: string;

    @Column({ nullable: true })
    samurdhi_center_information?: string;

    @Column({ nullable: true, type: 'float' })
    family_monthly_expenses?: number;

    @Column({ nullable: true })
    expenses_category?: string;

    @Column({ nullable: true, type: 'float' })
    family_monthly_income?: number;

    @Column({ nullable: true })
    income_category?: string;

    @Column({ nullable: true })
    income_individual_by_category?: string;

    @Column({ nullable: true, default: 0 })
    has_electricity?: number; // Yes/No

    @Column({ nullable: true, type: 'float' })
    electricity_unit?: number;

    @Column({ nullable: true })
    electricity_account_number?: string;

    @Column({ nullable: true, default: 0 })
    loss_of_livelihood?: number; // Yes/No

    @Column({ nullable: true })
    loss_of_livelihood_type?: number;

    @Column({ nullable: true })
    required_fuel_type?: number;

    @Column({ nullable: true, type: 'float' })
    monthly_fuel_amount?: number;

    @Column({ nullable: true })
    cooking_fuel_type?: string;

    @Column({ nullable: true })
    hh_number?: string;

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
    merchant_user?: MerchantUser

    @Column({ width: 1, default: 0 })
    data_approval_status?: number;

    @Column({ width: 1, default: 0 })
    data_submit_status?: number;

    @Column({ nullable: true })
    comment?: string;

    // @Column({ nullable: true, unique: true })
    // uuid?: string;

    // @Column({ nullable: true })
    // hh_number?: string;

    // @Column({ nullable: true })
    // eating_habits_changed?: string;

    // @Column({ nullable: true })
    // education_impact?: string;

    // @Column({ nullable: true })
    // child_care_impact?: string;

    // @Column({ nullable: true })
    // banking_status?: string;

    // @Column({ nullable: true })
    // preferred_cash_assistance_method?: string;

    // @Column({ nullable: true })
    // bank_type?: string;

    // @Column({ nullable: true })
    // top_needs1?: string;

    // @Column({ nullable: true })
    // top_needs2?: string;

    // @Column({ nullable: true })
    // top_needs3?: string;

    // @Column({ nullable: true })
    // item_availability?: string;

    // @Column({ nullable: true })
    // cash_assistance_risk?: string;

    // @Column({ nullable: true })
    // news_update_method?: string;

    // @Column({ nullable: true })
    // challenges_receiving_emergency_updates?: string;

    // @Column({ nullable: true })
    // has_mobile_phone?: string;

    // @Column({ nullable: true })
    // government_schemes?: string;

    // @Column({ nullable: true })
    // debit_from_abroad?: string;

    // @Column({ nullable: true })
    // debit_from_family_members?: string;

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
    // merchant_user?: MerchantUser

    // @Column({ width: 1, default: 0 })
    // data_approval_status?: number;

    // @Column({ width: 1, default: 0 })
    // data_submit_status?: number;

    // @Column({ nullable: true })
    // ui_created_at?: string;

    // @Column({ nullable: true })
    // ui_updated_at?: string;
}
