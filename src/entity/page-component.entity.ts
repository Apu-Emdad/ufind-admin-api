import { Entity, Column, BeforeInsert, Index, BeforeUpdate } from 'typeorm';

import { BaseEntity } from './base/base.entity';

import { ENTITY_PAGE_COMPONENT } from '../shared/constant/database.constant';
import { uniqueSlugPlugin } from './plugin/unique-slug-plugin';
import { LONGTEXT } from '../shared/constant/database.column';

/**
 * A PageComponent.
 */
@Entity(ENTITY_PAGE_COMPONENT)
@Index(['slug', 'lang_key'], { unique: true })
export class PageComponent extends BaseEntity {
    @Column()
    name: string;

    @Column()
    slug: string;

    @Column({ ...LONGTEXT as any, nullable: true })
    description: string;

    @Column({ ...LONGTEXT as any, nullable: true })
    attributes: any;

    @Column({ default: 'en', length: 3 })
    lang_key: string;

    @Column({ width: 1, default: true })
    is_active: boolean;

    @Column({ width: 1, default: false })
    is_deleted: boolean;

    @BeforeInsert()
    async generateSlug() {
        this.slug = await uniqueSlugPlugin(PageComponent, this.name, this.slug, this.lang_key);
    }

    @BeforeUpdate()
    @BeforeInsert()
    stringifyAttributes() {
        this.attributes = JSON.stringify(this.attributes);
    }
}
