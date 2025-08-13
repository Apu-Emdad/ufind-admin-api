import { Entity, Column, Index, ManyToOne, JoinColumn } from 'typeorm';

import { BaseEntity } from './base/base.entity';
import { I18nLocale } from './i18n-locale.entity';

import { ENTITY_I18N_LOCALE_OPTIONS } from '../shared/constant/database.constant';

/**
 * A I18nLocaleOptions.
 */
@Entity(ENTITY_I18N_LOCALE_OPTIONS)
@Index(['i18n_locale_key', 'key', 'lang_key'], { unique: true })
export class I18nLocaleOptions extends BaseEntity {
    @Column({ nullable: true })
    title: string;

    @Column()
    key: string;

    @Column()
    value: string;

    @Column({ default: 'en', length: 3 })
    lang_key: string;

    @Column()
    @Index()
    i18n_locale_key: string;

    @ManyToOne(() => I18nLocale, locale => locale.options, {
        onDelete: "CASCADE",
        // onUpdate: "CASCADE",
        nullable: false,
    })
    @JoinColumn([
        { name: 'i18n_locale_key', referencedColumnName: 'key' },
        { name: 'lang_key', referencedColumnName: 'lang_key' },
    ])
    i18n_locale: I18nLocale;

    @Column({ width: 1, default: true })
    is_active: boolean;

    @Column({ width: 1, default: false })
    @Index()
    is_deleted: boolean;
}
