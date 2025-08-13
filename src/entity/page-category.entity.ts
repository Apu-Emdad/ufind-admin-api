import { Entity, Column, BeforeInsert, OneToMany, Index } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { ENTITY_PAGE_CATEGORY } from '../shared/constant/database.constant';
import { uniqueSlugPlugin } from './plugin/unique-slug-plugin';
import { Page } from './page.entity';
import { LONGTEXT } from '../shared/constant/database.column';

/**
 * A PageCategory.
 */
@Entity(ENTITY_PAGE_CATEGORY)
@Index(['slug', 'lang_key'], { unique: true })
export class PageCategory extends BaseEntity {
    @Column()
    name: string;

    @Column({ nullable: true })
    sub_title: string;

    @Column()
    slug: string;

    @Column({ ...LONGTEXT as any, nullable: true })
    description: string;

    @Column({ default: 'en', length: 3 })
    lang_key: string;

    @Column({ width: 1, default: true })
    is_active: boolean;

    @Column({ width: 1, default: false })
    @Index()
    is_deleted: boolean;

    @OneToMany(() => Page, page => page.page_category, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
        // onUpdate: "CASCADE",
    })
    page: Page[];

    @BeforeInsert()
    async generateSlug() {
        this.slug = await uniqueSlugPlugin(PageCategory, this.name, this.slug, this.lang_key);
    }
}
