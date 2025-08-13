/* eslint-disable @typescript-eslint/no-unused-vars */
import { Column, Index, JoinColumn, ManyToOne } from 'typeorm';

import { BaseEntity } from './base/base.entity';
import { MerchantUser } from './merchant-user.entity';

/**
 * A HouseholdInfo.
 */
export class BaseHouseholdInfoEntity extends BaseEntity {
    @Column({ nullable: true, unique: true })
    uuid?: string;

    @Column({ nullable: true })
    hh_number?: string;

    @Column({ nullable: true })
    updater_uuid?: string;

    // @Column({ nullable: true })
    // @Index()
    // user_id?: number;

    @Column({ nullable: true })
    @Index()
    beneficiary_uuid?: string;

    // @OneToOne(() => User, (user: User) => user.id)
    // @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
    // user?: User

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
    address?: string;

    @Column({ nullable: true })
    data_collection_date?: string;

    @Column({ nullable: true })
    data_modification_date?: string;

    @Column({ nullable: true })
    data_verification_date: string;

    @Column({ nullable: true })
    geo_province_id: number;

    @Column({ nullable: true })
    geo_district_id: number;

    @Column({ nullable: true })
    geo_ds_division_id: number;

    @Column({ nullable: true })
    geo_grama_id: number;

    @Column({ nullable: true })
    qr_code: string;

    @Column({ nullable: true })
    definition: string;

    @Column({ nullable: true })
    more_than_one_family: number;

    @Column({ nullable: true })
    family_submitted_application: number;

    @Column({ nullable: true })
    family_data_collected: number;

    @Column({ nullable: true })
    family_members_count: number;

    @Column({ nullable: true })
    family_with_parents_info: number;

    @Column({ nullable: true })
    hh_serial_no: string;

    @Column({ nullable: true })
    samurdhi_beneficiary: number;

    @Column({ nullable: true })
    samurdhi_beneficiary_type: number;

    @Column({ nullable: true })
    samurdhi_benefit_value: number;

    @Column({ nullable: true })
    samurdhi_bank_account_no: number;

    @Column({ nullable: true })
    samurdhi_center_information: number;

    @Column({ nullable: true })
    samurdhi_zone: string;

    @Column({ nullable: true })
    samurdhi_amount: number;

    @Column({ nullable: true })
    have_land: number;

    @Column({ nullable: true })
    amount_of_land: string;

    @Column({ type: 'float', nullable: true })
    total_cultivable_land: number;

    @Column({ nullable: true })
    crops_grown_land: string;

    @Column({ nullable: true })
    have_cultivable_paddy_land: number;

    @Column({ type: 'float', nullable: true })
    total_cultivable_paddy_land: number;

    @Column({ nullable: true })
    have_owns_vehicles: number;

    @Column({ nullable: true })
    vehicles_type: string;

    @Column({ nullable: true })
    number_of_vehicles: string;

    @Column({ nullable: true })
    have_economic_machinery: number;

    @Column({ nullable: true })
    machinery_type: string;

    @Column({ nullable: true })
    quantity_of_machinery_type: string;

    @Column({ nullable: true })
    have_animal_husbandry_livestock: number;

    @Column({ nullable: true })
    animal_husbandry_livestock_type: string;

    @Column({ nullable: true })
    animal_husbandry_type_number: string;

    @Column({ nullable: true })
    house_type?: string;

    @Column({ nullable: true })
    house_floor_type?: string;

    @Column({ nullable: true })
    house_roof_type?: string;

    @Column({ nullable: true })
    house_wall_type?: string;

    @Column({ nullable: true })
    house_floor_area?: string;

    @Column({ nullable: true })
    has_secure_door?: number;

    @Column({ nullable: true })
    has_secure_door_windows?: number;

    @Column({ nullable: true })
    residential_nature?: string;

    @Column({ nullable: true })
    residential_ownership?: string;

    @Column({ nullable: true })
    has_other_house?: number;

    @Column({ nullable: true })
    light_source?: string;

    @Column({ nullable: true })
    drinking_water_source?: string;

    @Column({ nullable: true })
    sanitation_facilities?: string;

    @Column({ nullable: true })
    toilet_type?: string;

    @Column({ nullable: true })
    image_floor_img_url?: string;

    @Column({ nullable: true })
    image_floor_name?: string;

    @Column({ nullable: true })
    image_floor_type?: string;

    @Column({ nullable: true })
    image_floor_date?: string;

    @Column({ nullable: true })
    machinary_owned_img_url?: string;

    @Column({ nullable: true })
    machinary_owned_name?: string;

    @Column({ nullable: true })
    machinary_owned_type?: string;

    @Column({ nullable: true })
    machinary_owned_date?: string;

    @Column({ nullable: true })
    house_roof_img_url?: string;

    @Column({ nullable: true })
    house_roof_img_name?: string;

    @Column({ nullable: true })
    house_roof_img_type?: string;

    @Column({ nullable: true })
    house_roof_img_date?: string;

    @Column({ nullable: true })
    photo_of_house_front_url?: string;

    @Column({ nullable: true })
    front_photo_file_name?: string;

    @Column({ nullable: true })
    front_photo_file_type?: string;

    @Column({ nullable: true })
    front_photo_file_date?: string;

    @Column({ nullable: true })
    photo_of_house_back_url?: string;

    @Column({ nullable: true })
    back_photo_file_name?: string;

    @Column({ nullable: true })
    back_photo_file_type?: string;

    @Column({ nullable: true })
    back_photo_file_date?: string;

    @Column({ nullable: true })
    photo_of_house_left_url?: string;

    @Column({ nullable: true })
    left_photo_file_name?: string;

    @Column({ nullable: true })
    left_photo_file_type?: string;

    @Column({ nullable: true })
    left_photo_file_date?: string;

    @Column({ nullable: true })
    photo_of_house_right_url?: string;

    @Column({ nullable: true })
    right_photo_file_name?: string;

    @Column({ nullable: true })
    right_photo_file_type?: string;

    @Column({ nullable: true })
    right_photo_file_date?: string;

    @Column({ nullable: true })
    family_monthly_expenses: string;

    @Column({ nullable: true })
    expenses_category: string;

    @Column({ type: 'float', nullable: true })
    family_monthly_income: number;

    @Column({ nullable: true })
    income_category: string;

    @Column({ nullable: true })
    monthly_fuel_amount_type: string;

    @Column({ nullable: true })
    income_individual_by_category: string;

    @Column({ nullable: true })
    has_electricity: number;

    @Column({ type: 'float', nullable: true })
    electricity_unit: number;

    @Column({ nullable: true })
    electricity_account_number: string;

    @Column({ nullable: true })
    required_fuel_type: string;

    @Column({ nullable: true })
    monthly_fuel_amount: string;

    @Column({ nullable: true })
    cooking_fuel_type: string;

    @Column({ nullable: true })
    cooking_fuel_type_amount: string;

    @Column({ nullable: true })
    natural_disasters_affected: string;

    @Column({ nullable: true })
    lost_income_6_month: number;

    @Column({ nullable: true })
    income_lost: string;

    @Column({ nullable: true })
    loss_of_livelihood: number;

    @Column({ nullable: true })
    loss_of_livelihood_type: string;

    @Column({ type: 'float', nullable: true })
    latitude: number;

    @Column({ type: 'float', nullable: true })
    longitude: number;
}
