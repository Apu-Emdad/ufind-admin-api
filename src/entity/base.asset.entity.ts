/* eslint-disable @typescript-eslint/no-unused-vars */
import { Column, Index, OneToOne, JoinColumn, ManyToOne } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { MerchantUser } from './merchant-user.entity';
import { User } from './user.entity';

/**
 * A Asset.
 */
export class BaseAssetEntity extends BaseEntity {
    @Column({ nullable: true, unique: true })
    uuid?: string;

    @Column({ nullable: true })
    hh_number?: string;

    @Column({ nullable: true })
    general_info_uuid?: string;

    @Column({ nullable: true })
    updater_uuid?: string;

    @Column({ type: 'float', nullable: true })
    have_land?: number;

    @Column({ nullable: true })
    amount_of_land?: string;

    @Column({ type: 'float', nullable: true })
    total_cultivable_land?: number;

    @Column({ nullable: true })
    crops_grown_land?: string;

    @Column({ nullable: true })
    have_cultivable_paddy_land?: number;

    @Column({ type: 'float', nullable: true })
    total_cultivable_paddy_land?: number;

    @Column({ type: 'float', nullable: true })
    have_owns_vehicles?: number;

    @Column({ nullable: true })
    vehicles_type?: string;

    @Column({ nullable: true })
    number_of_vehicles?: string;

    @Column({ type: 'float', nullable: true })
    have_economic_machinery?: number;

    @Column({ nullable: true })
    machinery_type?: string;

    @Column({ nullable: true })
    quantity_of_machinery_type?: string;

    @Column({ type: 'float', nullable: true })
    have_animal_husbandry_livestock?: number;

    @Column({ nullable: true })
    animal_husbandry_livestock_type?: string;

    @Column({ nullable: true })
    animal_husbandry_type_number?: string;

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

    @Column({ type: 'float', nullable: true })
    has_secure_door?: number;

    @Column({ nullable: true })
    has_secure_door_windows?: number;

    @Column({ nullable: true })
    residential_nature?: string;

    @Column({ nullable: true })
    residential_ownership?: string;

    @Column({ type: 'float', nullable: true })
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
    natural_disasters_affected?: string;

    @Column({ nullable: true })
    bank_account?: string;

    @Column({ nullable: true })
    bank_title?: string;

    @Column({ nullable: true })
    bank_branch?: string;

    @Column({ nullable: true })
    bank_name?: string;

    @Column({ nullable: true })
    bank_account_nominee?: string;

    @Column({ nullable: true })
    ownership?: string;

    @Column({ type: 'float', nullable: true })
    latitude?: number;

    @Column({ type: 'float', nullable: true })
    longitude?: number;

    @Column({ nullable: true })
    photo_of_house_front?: string;

    @Column({ nullable: true })
    front_photo_file_name?: string;

    @Column({ nullable: true })
    front_photo_file_type?: string;

    @Column({ nullable: true })
    front_photo_file_date?: string;

    @Column({ nullable: true })
    photo_of_house_back?: string;

    @Column({ nullable: true })
    back_photo_file_name?: string;

    @Column({ nullable: true })
    back_photo_file_type?: string;

    @Column({ nullable: true })
    back_photo_file_date?: string;

    @Column({ nullable: true })
    photo_of_house_left?: string;

    @Column({ nullable: true })
    left_photo_file_name?: string;

    @Column({ nullable: true })
    left_photo_file_type?: string;

    @Column({ nullable: true })
    left_photo_file_date?: string;

    @Column({ nullable: true })
    photo_of_house_right?: string;

    @Column({ nullable: true })
    right_photo_file_name?: string;

    @Column({ nullable: true })
    right_photo_file_type?: string;

    @Column({ nullable: true })
    right_photo_file_date?: string;

    @Column({ nullable: true })
    image_floor?: string;

    @Column({ nullable: true })
    image_floor_name?: string;

    @Column({ nullable: true })
    image_floor_type?: string;

    @Column({ nullable: true })
    image_floor_date?: string;

    @Column({ nullable: true })
    house_roof_img?: string;

    @Column({ nullable: true })
    house_roof_img_name?: string;

    @Column({ nullable: true })
    house_roof_img_type?: string;

    @Column({ nullable: true })
    house_roof_img_date?: string;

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
    account_type?: string;

    @Column({ nullable: true })
    account_holder?: string;

    @Column({ nullable: true })
    machinary_owned?: string;

    @Column({ nullable: true })
    machinary_owned_name?: string;

    @Column({ nullable: true })
    machinary_owned_type?: string;

    @Column({ nullable: true })
    machinary_owned_date?: string;

    // @Column({ nullable: true, unique: true })
    // uuid?: string;

    // @Column({ nullable: true })
    // hh_number?: string;

    // @Column({ nullable: true })
    // livestock_no_of_cows?: string;

    // @Column({ nullable: true })
    // livestock_goats?: string;

    // @Column({ nullable: true })
    // livestock_swine?: string;

    // @Column({ nullable: true })
    // livestock_poultry?: string;

    // @Column({ nullable: true })
    // livestock_bees?: string;

    // @Column({ nullable: true })
    // livestock_other_animals?: string;

    // @Column({ nullable: true })
    // access_to_land?: string;

    // @Column({ nullable: true })
    // farm_activities?: string;

    // @Column({ nullable: true })
    // agriculture_yields_usage?: string;

    // @Column({ nullable: true })
    // debit_from_family_members?: string;

    // @Column({ nullable: true })
    // housing?: number;

    // @Column({ nullable: true })
    // housing_space?: string;

    // @Column({ nullable: true })
    // wash_facilities?: string;

    // @Column({ nullable: true })
    // drinking_water?: string;

    // @Column({ nullable: true })
    // sanitation?: string;

    // @Column({ nullable: true })
    // household_assets?: string;

    // @Column({ nullable: true })
    // world_bank_list?: string;

    // @Column({ nullable: true })
    // livelihood_assets?: string;

    // @Column({ nullable: true })
    // agriculture_equipments?: string;

    // @Column({ nullable: true })
    // educational_assets?: string;

    // @Column({ nullable: true })
    // select_educational_assets?: string;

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
    // space?: string;

    // @Column({ nullable: true })
    // roof?: string;

    // @Column({ nullable: true })
    // floor?: string;

    // @Column({ nullable: true })
    // wall?: string;

    // @Column({ nullable: true })
    // ui_created_at?: string;

    // @Column({ nullable: true })
    // ui_updated_at?: string;

    // @BeforeInsert()
    // async generateUUID() {
    //     this.uuid = await uniqueUUIDPlugin(this.uuid);
    // }
    // @BeforeInsert()
    // public beforeInsert() {
    //     // this.created = new Date();

    //     // @TODO Get info from JWT
    //     // this.createdBy = null;
    // }

}
