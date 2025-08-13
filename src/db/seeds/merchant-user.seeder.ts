import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { MerchantUser } from 'src/entity/merchant-user.entity';
import { merchantUsersSeedData } from '../seed-data/merchant-user.seed-data';
import { bcryptedPassword } from 'src/security';

export default class MerchantUserSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
  ): Promise<any> {
    // const repository = dataSource.getRepository(MerchantUser);

    // for (const user of merchantUsersSeedData) {
    //   user.password = await bcryptedPassword(user.password);
    //   await repository.save(user as any);
    // }
  }
}
