/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { ENTITY_PAGE_MENU } from '../shared/constant/database.constant';

/**
 * A Menu.
 */
@Entity(ENTITY_PAGE_MENU)
export class PageMenu extends BaseEntity {
    @Column({ width: 191 })
    name: string;

    @Column({ width: 50 })
    type: string;

    @Column({ length: 191, nullable: true })
    translate_name: string;

    @Column({ width: 50, nullable: true })
    icon: string;

    @Column({ width: 191 })
    end_point: string;

    @Column({ length: 100, nullable: true })
    page_route: string;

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
