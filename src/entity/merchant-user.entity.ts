import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Exclude } from 'class-transformer';

import { BaseEntity } from './base/base.entity';

import { ENTITY_MERCHANT_USER } from '../shared/constant/database.constant';
import { BIGINT } from '../shared/constant/database.column';
import { GeoProvince } from './geo.province.entity';
import { GeoDistrict } from './geo.district.entity';
import { GeoDsDivision } from './geo.ds-division.entity';
import { GeoGrama } from './geo.grama.entity';
import { User } from './user.entity';

@Entity(ENTITY_MERCHANT_USER)
export class MerchantUser extends BaseEntity {
    @Column({ unique: true, nullable: true })
    username?: string;

    @Column({ nullable: true })
    first_name?: string;

    @Column({ nullable: true })
    last_name?: string;

    @Column({ unique: true, nullable: true })
    email: string;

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

    @Column({ width: 1, default: false })
    is_deleted?: boolean;

    @Column({ nullable: true })
    geo_province_id?: number;

    @ManyToOne(() => GeoProvince, (geoProvince: GeoProvince) => geoProvince.id)
    @JoinColumn({ name: 'geo_province_id', referencedColumnName: 'id' })
    province?: GeoProvince;

    @Column({ nullable: true })
    geo_district_id?: number;

    @ManyToOne(() => GeoDistrict, (geoDistrict: GeoDistrict) => geoDistrict.id)
    @JoinColumn({ name: 'geo_district_id', referencedColumnName: 'id', foreignKeyConstraintName: `FK_${ENTITY_MERCHANT_USER}_geo_district_id` })
    district?: GeoDistrict;

    @Column({ nullable: true })
    geo_ds_division_id?: number;

    @Column({ nullable: true })
    address?: string;

    @ManyToOne(() => GeoDsDivision, (geoDsDivision: GeoDsDivision) => geoDsDivision.id)
    @JoinColumn({ name: 'geo_district_id', referencedColumnName: 'id' })
    ds_division?: GeoDsDivision;

    @Column({ nullable: true })
    geo_grama_id?: number;

    @ManyToOne(() => GeoGrama, (geoGrama: GeoGrama) => geoGrama.id)
    @JoinColumn({ name: 'geo_grama_id', referencedColumnName: 'id' })
    grama?: GeoDsDivision;

    @OneToMany(() => User, user => user.merchant_user, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
        // onUpdate: "CASCADE",
    })
    merchant_user?: User[];
}
