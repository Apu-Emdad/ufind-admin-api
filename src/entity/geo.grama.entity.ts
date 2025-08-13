/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column, Index } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { ENTITY_GEO_GRAMA } from '../shared/constant/database.constant';
/**
 * A Upazila.
 */
@Entity(ENTITY_GEO_GRAMA)
@Index(['geo_province_id', 'geo_district_id', 'geo_ds_division_id'])
@Index(['latitude', 'longitude'])
export class GeoGrama extends BaseEntity {
    @Column()
    name: string;

    @Column({ nullable: true })
    shape: string;

    @Column({ nullable: true })
    admin4_name_si: string;

    @Column({ nullable: true })
    admin4_name_ta: string;

    @Column({ nullable: true })
    admin4_pcode: string;

    @Column({ nullable: true })
    admin4_ref_name: string;

    @Column({ nullable: true })
    admin3_name_en: string;

    @Column({ nullable: true })
    admin3_name_si: string;

    @Column({ nullable: true })
    admin3_name_ta: string;

    @Column({ nullable: true })
    admin3_pcode: string;

    @Column({ nullable: true })
    admin2_name_en: string;

    @Column({ nullable: true })
    admin2_name_si: string;

    @Column({ nullable: true })
    admin2_name_ta: string;

    @Column({ nullable: true })
    admin2_pcode: string;

    @Column({ nullable: true })
    admin1_name_en: string;

    @Column({ nullable: true })
    admin1_name_si: string;

    @Column({ nullable: true })
    admin1_name_ta: string;

    @Column({ nullable: true })
    admin1_pcode: string;

    @Column({ nullable: true })
    admin0_name_en: string;

    @Column({ nullable: true })
    admin0_name_si: string;

    @Column({ nullable: true })
    admin0_name_ta: string;

    @Column({ nullable: true })
    admin0_pcode: string;

    @Column({ nullable: true })
    date: Date;

    @Column({ nullable: true })
    valid_on: Date;

    @Column({ nullable: true })
    valid_to: Date;

    @Column({ type: 'float', nullable: true })
    shape_length: number;

    @Column({ type: 'float', nullable: true })
    shape_area: number;

    @Column({ nullable: true })
    geo_province_id: number;

    @Column({ nullable: true })
    geo_district_id: number;

    @Column({ nullable: true })
    geo_ds_division_id: number;

    @Column({ type: 'float', nullable: true })
    latitude: number;

    @Column({ type: 'float', nullable: true })
    longitude: number;

    @Column({ nullable: true, length: 50 })
    translate_code: string;

    @Column({ width: 1, default: true })
    is_active: boolean;

    @Column({ width: 1, default: false })
    is_deleted: boolean;
}
