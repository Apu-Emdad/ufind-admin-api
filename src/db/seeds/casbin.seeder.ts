import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { casbinSeedData, ICasbin } from '../seed-data/casbin.seed-data';
import { Casbin } from 'src/entity/casbin.entity';

export default class CasbinSeeder implements Seeder {
  public async run(
    dataSource: DataSource
  ): Promise<any> {
    const repository = dataSource.getRepository(Casbin);
    casbinSeedData.forEach(async (data: ICasbin) => {
      await repository.save(data);
    });
  }
}
