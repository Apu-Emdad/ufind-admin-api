import { Entity, Column, BeforeInsert, JoinColumn, ManyToOne, OneToMany, Index, BeforeUpdate } from 'typeorm';

import { BaseEntity } from './base/base.entity';
import { PageCategory } from './page-category.entity';
import { PageBuilder } from './page-builder.entity';

import { ENTITY_PAGE } from '../shared/constant/database.constant';
import { uniqueSlugPlugin } from './plugin/unique-slug-plugin';
import { LONGTEXT } from '../shared/constant/database.column';

/**
 * A Page.
 */

@Entity(ENTITY_PAGE)
@Index(['slug', 'lang_key'], { unique: true })
export class Page extends BaseEntity {
    @Column()
    name: string;

    @Column({ nullable: true })
    sub_title: string;

    @Column()
    slug: string;

    @Column({ ...LONGTEXT as any, nullable: true })
    description: string;

    @Column({ nullable: true })
    @Index()
    page_category_id: number;

    @OneToMany(() => PageBuilder, pageBuilder => pageBuilder.page, {
        cascade: true,
        eager: true,
        onDelete: 'CASCADE',
        // onUpdate: "CASCADE",
    })
    page_builder: PageBuilder;

    @ManyToOne(() => PageCategory, (category: PageCategory) => category.id)
    @JoinColumn({ name: 'page_category_id', referencedColumnName: 'id' })
    page_category: PageCategory

    @Column({ ...LONGTEXT as any, nullable: true })
    attributes: string;

    @Column({ default: 'en', length: 3 })
    lang_key: string;

    @Column({ width: 1, default: true })
    @Index()
    is_active: boolean;

    @Column({ width: 1, default: false })
    @Index()
    is_deleted: boolean;

    @BeforeInsert()
    async generateSlug() {
        this.slug = await uniqueSlugPlugin(Page, this.name, this.slug, this.lang_key);
    }

    @BeforeUpdate()
    @BeforeInsert()
    stringifyAttributes() {
        this.attributes = JSON.stringify(this.attributes);
    }
}
