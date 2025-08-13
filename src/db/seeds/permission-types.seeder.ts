import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { IpermissionType, permissionTypesSeedData } from '../seed-data/permission-types.seed-data';
import { PermissionType } from 'src/entity/permission-type.entity';

export default class PermissionTypeSeeder implements Seeder {
  public async run(
    dataSource: DataSource
  ): Promise<any> {
    const repository = dataSource.getRepository(PermissionType);
    permissionTypesSeedData.forEach(async (data: IpermissionType) => {
      await repository.save(data);
    });
  }
}
