import { Entity, Column, Index, OneToMany } from 'typeorm';

import { BaseEntity } from './base/base.entity';
import { I18nLocaleOptions } from './i18n-locale-option.entity';

import { ENTITY_I18N_LOCALE } from '../shared/constant/database.constant';

/**
 * A I18nLocale.
 */
@Entity(ENTITY_I18N_LOCALE)
@Index(['key', 'lang_key'], { unique: true })
export class I18nLocale extends BaseEntity {
    @Column({ nullable: true })
    title: string;

    @Column()
    key: string;

    @Column()
    value: string;

    @Column({ default: 'en', length: 3 })
    lang_key: string;

    @OneToMany(() => I18nLocaleOptions, option => option.i18n_locale, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
        // onUpdate: "CASCADE",
    })
    options: I18nLocaleOptions[];

    @Column({ width: 1, default: true })
    is_active: boolean;

    @Column({ width: 1, default: false })
    @Index()
    is_deleted: boolean;
}
