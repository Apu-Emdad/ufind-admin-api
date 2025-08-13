/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column } from 'typeorm';


import { ENTITY_ASSETS_APPLAY } from '../shared/constant/database.constant';

import { BaseAssetEntity } from './base.asset.entity';

/**
 * A Asset.
 */
@Entity(ENTITY_ASSETS_APPLAY)
export class AssetApplay extends BaseAssetEntity {
    @Column({ nullable: true, unique: true })
    live_data_id?: string;

    // @BeforeInsert()
    // async generateUUID() {
    //     this.uuid = await uniqueUUIDPlugin(this.uuid);
    // }
    // @BeforeInsert()
    // public beforeInsert() {
    //     // this.created = new Date();

    //     // @TODO Get info from JWT
    //     // this.createdBy = null;
    // }

}
