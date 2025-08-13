/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity } from 'typeorm';

import { ENTITY_ASSETS } from '../shared/constant/database.constant';
import { BaseAssetEntity } from './base.asset.entity';

/**
 * A Asset.
 */
@Entity(ENTITY_ASSETS)
export class Asset extends BaseAssetEntity {

}
