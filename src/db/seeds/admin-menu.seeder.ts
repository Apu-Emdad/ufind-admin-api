import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { adminMenusSeedData } from '../seed-data/admin-menu.seed-data';
import { AdminMenu } from 'src/entity/admin-menu.entity';

export default class AdminMenuSeeder implements Seeder {
  public async run(
    dataSource: DataSource
  ): Promise<any> {
    const repository = dataSource.getRepository(AdminMenu);
    adminMenusSeedData.forEach(async (menu: any) => {
      menu.permissions = menu.permissions && menu.permissions.length > 0 ? JSON.stringify(menu.permissions) : null;
      await repository.save(menu);
    });
  }
}
