/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { ENTITY_PERMISSION_TYPE } from './../shared/constant/database.constant';

/**
 * A PermissionType.
 */
@Entity(ENTITY_PERMISSION_TYPE)
export class PermissionType extends BaseEntity {
    @Column({ length: 50 })
    name: string;

    @Column({ length: 50, nullable: true })
    key: string;
}
