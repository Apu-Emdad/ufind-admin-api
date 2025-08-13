/* eslint-disable @typescript-eslint/no-unused-vars */
import { Entity } from 'typeorm';

import { BaseIncomeEntity } from './base.income.entity';

import { ENTITY_INCOME } from '../shared/constant/database.constant';

/**
 * A Income.
 */
@Entity(ENTITY_INCOME)
export class Income extends BaseIncomeEntity {

}
