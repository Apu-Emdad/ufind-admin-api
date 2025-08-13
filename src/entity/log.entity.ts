/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { ENTITY_LOGS } from '../shared/constant/database.constant';
import { LONGTEXT } from '../shared/constant/database.column';

/**
 * A Menu.
 */
@Entity(ENTITY_LOGS)
export class Logs extends BaseEntity {
    @Column({ width: 191, nullable: true })
    method: string;

    @Column({ width: 191, nullable: true })
    models: string;

    @Column({ width: 191, nullable: true })
    remote_address: string;

    @Column({ width: 191, nullable: true })
    url: string;

    @Column({ ...LONGTEXT as any, nullable: true })
    headers: string;

    @Column({ ...LONGTEXT as any, nullable: true })
    body: string;

    @Column({ ...LONGTEXT as any, nullable: true })
    query: string;

    @Column({ ...LONGTEXT as any, nullable: true })
    params: string;
}
