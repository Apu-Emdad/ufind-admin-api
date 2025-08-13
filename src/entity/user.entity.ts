import { Entity, Column, Index, ManyToOne, JoinColumn, OneToOne, OneToMany } from 'typeorm';
import { Exclude } from 'class-transformer';

import { ENTITY_USER } from './../shared/constant/database.constant';
import { BIGINT } from '../shared/constant/database.column';

import { BaseEntity } from './base/base.entity';
import { MerchantUser } from './merchant-user.entity';
import { GeneralInfo } from './general-info.entity';
import { Medical } from './medical.entity';
import { Asset } from './asset.entity';
import { Income } from './income.entity';
import { GeneralInfoApplay } from './general-info-applay.entity';
import { MedicalApplay } from './medical-applay.entity';
import { AssetApplay } from './asset-applay.entity';
import { IncomeApplay } from './income-applay.entity';
import { EducationApplay } from './education-apply.entity';
import { Education } from './education.entity';
import { HouseholdInfo } from './household-Info.entity';
import { HouseholdInfoApply } from './household-Info-apply.entity';

@Entity(ENTITY_USER)
export class User extends BaseEntity {
    @Column({ unique: true, nullable: true })
    username?: string;

    @Column({ unique: true, nullable: true })
    uuid?: string;

    @Column({ nullable: true })
    first_name?: string;

    @Column({ nullable: true })
    last_name?: string;

    @Column({ nullable: true })
    beneficiary_name?: string;

    @Column({ unique: true, nullable: true })
    nic_number?: string;

    @Column({ nullable: true })
    hh_number?: string;

    @Column({ unique: true, nullable: true })
    email: string;

    @Column({ nullable: true })
    @Index()
    member_info_uuid?: string;

    @Column({ nullable: true })
    @Index()
    household_info_uuid?: string;

    @Column({ nullable: true })
    @Index()
    household_info_apply_live_uuid?: string;

    @Column({ nullable: true })
    @Index()
    merchant_user_id?: number;

    @ManyToOne(() => MerchantUser, (merchant_user: MerchantUser) => merchant_user.id)
    @JoinColumn({ name: 'merchant_user_id', referencedColumnName: 'id' })
    merchant_user?: MerchantUser;

    @OneToOne(() => GeneralInfo, (generalInfo: GeneralInfo) => generalInfo.user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    general_info?: GeneralInfo;

    @OneToOne(() => GeneralInfoApplay, (generalInfo: GeneralInfoApplay) => generalInfo.user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE'
    })
    general_info_applay?: GeneralInfoApplay;

    @OneToOne(() => Medical, (medical: Medical) => medical.user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    medical?: Medical;

    @OneToOne(() => MedicalApplay, (medical: MedicalApplay) => medical.user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    medical_applay?: MedicalApplay;

    @OneToOne(() => Asset, (asset: Asset) => asset.user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    asset?: Asset;

    @OneToOne(() => AssetApplay, (asset: AssetApplay) => asset.user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    asset_applay?: AssetApplay;

    @OneToOne(() => Income, (income: Income) => income.user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    income?: Income;

    @OneToOne(() => IncomeApplay, (income: IncomeApplay) => income.user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    income_applay?: IncomeApplay;

    @OneToMany(() => Education, (education: Education) => education.user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    education?: Education[];

    @OneToMany(() => EducationApplay, (education: EducationApplay) => education.user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    education_applay?: EducationApplay[];

    @ManyToOne(() => HouseholdInfo, (household_info: HouseholdInfo) => household_info.uuid, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'household_info_uuid', referencedColumnName: 'uuid' })
    household_info?: HouseholdInfo;

    @ManyToOne(() => HouseholdInfoApply, (hia: HouseholdInfoApply) => hia.live_data_uuid, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'household_info_apply_live_uuid', referencedColumnName: 'live_data_uuid' })
    household_info_apply?: HouseholdInfoApply;

    @Column({ nullable: true })
    @Exclude()
    password?: string;

    @Column({ ...BIGINT as any, nullable: true })
    password_reset_at?: number;

    @Column({ nullable: true })
    image_url?: string;

    @Column({ nullable: true, select: false })
    refresh_token?: string;

    @Column({ length: 6, nullable: true })
    code?: string;

    @Column({ ...BIGINT as any, nullable: true })
    expiry_time?: number;

    @Column({ width: 1, default: true })
    is_active?: boolean;

    @Column({ width: 1, default: 0 })
    verification_status?: number;

    @Column({ width: 1, default: false })
    is_deleted?: boolean;

    @Column({ width: 1, default: false })
    nic_verification_status?: boolean;

    @Column({ width: 1, default: false })
    apply_status?: boolean;
}
