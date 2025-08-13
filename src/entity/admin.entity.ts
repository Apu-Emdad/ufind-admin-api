import { Entity, Column } from 'typeorm';
import { Exclude } from 'class-transformer';

import { BaseEntity } from './base/base.entity';

import { ENTITY_ADMIN } from '../shared/constant/database.constant';
import { BIGINT } from '../shared/constant/database.column';

@Entity(ENTITY_ADMIN)
export class Admin extends BaseEntity {
    @Column({ unique: true })
    username: string;

    @Column({ nullable: true })
    first_name?: string;

    @Column({ nullable: true })
    last_name?: string;

    @Column({ unique: true })
    email: string;

    @Column({ nullable: true })
    @Exclude()
    password?: string;

    @Column({ ...BIGINT as any, nullable: true })
    password_reset_at?: number;

    @Column({ nullable: true })
    image_url?: string;

    @Column({ nullable: true })
    role_id?: number;

    @Column({ nullable: true })
    refresh_token?: string;
    
    @Column({ width: 1, default: true })
    is_active: boolean;

    @Column({ width: 1, default: false })
    is_deleted: boolean;
}
