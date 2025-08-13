import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { rolesSeedData } from '../seed-data/roles.seed-data';
import { Role } from 'src/entity/role.entity';

export default class RoleSeeder implements Seeder {
  public async run(
    dataSource: DataSource
  ): Promise<any> {
    const repository = dataSource.getRepository(Role);
    rolesSeedData.forEach(async (role: any) => {
      role.menus = role.menus && role.menus.length > 0 ? JSON.stringify(role.menus) : null;
      await repository.save(role);
    });
  }
}
