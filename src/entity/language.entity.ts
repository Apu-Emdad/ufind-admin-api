/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column, PrimaryColumn } from 'typeorm';

import { ENTITY_LANGUAGE } from './../shared/constant/database.constant';

/**
 * A Language.
 */
@Entity(ENTITY_LANGUAGE)
export class Language {
    @PrimaryColumn({ width: 2 })
    code: string;

    @Column()
    name: string;

    @Column({ width: 1, default: true })
    is_active: boolean;

    @Column({ width: 1, default: false })
    is_deleted: boolean;

    @Column({ width: 1 })
    is_default: boolean;
}
