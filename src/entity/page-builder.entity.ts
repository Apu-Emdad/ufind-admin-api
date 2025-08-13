import { Entity, Column, BeforeInsert, JoinColumn, ManyToOne, Index } from 'typeorm';

import { BaseEntity } from './base/base.entity';
import { Page } from './page.entity';

import { ENTITY_PAGE_BUILDER } from '../shared/constant/database.constant';
import { uniqueSlugPlugin } from './plugin/unique-slug-plugin';
import { Exclude } from 'class-transformer';
import { PageComponent } from './page-component.entity';

/**
 * A Page.
 */

@Entity(ENTITY_PAGE_BUILDER)
@Index(['slug', 'lang_key'], { unique: true })
export class PageBuilder extends BaseEntity {
    @Column()
    name: string;

    @Column()
    slug: string;

    @Column({ nullable: true })
    input_key: string;

    @Column({ nullable: true })
    @Index()
    page_id: number;

    @ManyToOne(() => Page, page => page.page_builder, {
        onDelete: "CASCADE",
        // onUpdate: "CASCADE",
        nullable: false,
    })
    @JoinColumn({ name: 'page_id' })
    @Exclude()
    page: Page;

    @Column({ nullable: true })
    @Index()
    page_component_id: number;

    @ManyToOne(() => PageComponent, (pageComponent: PageComponent) => pageComponent.id)
    @JoinColumn({ name: 'page_component_id', referencedColumnName: 'id' })
    page_component: PageComponent

    @Column({ width: 1, default: false })
    is_multi_row: boolean;

    @Column({ default: 'en', length: 3 })
    lang_key: string;

    @Column({ width: 1, default: true, select: false })
    is_active: boolean;

    @Column({ width: 1, default: false, select: false })
    is_deleted: boolean;

    @BeforeInsert()
    async generateSlug() {
        this.slug = await uniqueSlugPlugin(PageBuilder, this.name, this.slug, this.lang_key);
    }
}
