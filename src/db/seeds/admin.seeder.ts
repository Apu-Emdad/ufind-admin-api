import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { adminsSeedData } from '../seed-data/admin.seed-data';
import { bcryptedPassword } from 'src/security';
import { Admin } from 'src/entity/admin.entity';

export default class AdminSeeder implements Seeder {
  public async run(
    dataSource: DataSource
  ): Promise<any> {
    const repository = dataSource.getRepository(Admin);
    for (const admin of adminsSeedData) {
      admin.password = await bcryptedPassword(admin.password);
      await repository.save(admin as any);
    }
  }
}
