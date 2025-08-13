/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { ENTITY_ROLE } from '../shared/constant/database.constant';
import { LONGTEXT } from '../shared/constant/database.column';
/**
 * A Role.
 */
@Entity(ENTITY_ROLE)
export class Role extends BaseEntity {
    @Column()
    name: string;

    @Column({ ...LONGTEXT as any, nullable: true })
    menus: string;

    @Column({ width: 1, default: true })
    is_active: boolean;

    @Column({ width: 1, default: false })
    is_deleted: boolean;
}
