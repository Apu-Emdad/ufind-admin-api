/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity, Column } from 'typeorm';

import { BaseIncomeEntity } from './base.income.entity';

import { ENTITY_INCOME_APPLAY } from '../shared/constant/database.constant';

/**
 * A Income.
 */
@Entity(ENTITY_INCOME_APPLAY)
export class IncomeApplay extends BaseIncomeEntity {
    @Column({ nullable: true, unique: true })
    live_data_id?: string;
}
