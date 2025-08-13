/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { ENTITY_ADMIN_MENU } from '../shared/constant/database.constant';
import { LONGTEXT } from '../shared/constant/database.column';

/**
 * A Admin Menu.
 */
@Entity(ENTITY_ADMIN_MENU)
export class AdminMenu extends BaseEntity {
    @Column({ length: 50 })
    name: string;

    @Column({ length: 50, default: 'main' })
    nav_type: string;

    @Column({ length: 191, nullable: true })
    translate_name: string;

    @Column({ length: 50, nullable: true })
    icon: string;

    @Column({ length: 191, nullable: true })
    end_point: string;

    @Column({ length: 191, nullable: true })
    router_link: string;

    @Column({ ...LONGTEXT as any, nullable: true })
    permissions: string;

    @Column({ nullable: true })
    parent_id: number;

    @Column({ nullable: true })
    position: number;

    @Column({ width: 1, default: true })
    is_menu: boolean;

    @Column({ width: 1, default: true })
    is_active: boolean;

    @Column({ width: 1, default: false })
    is_deleted: boolean;
}
