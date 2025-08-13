import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { PageComponent } from 'src/entity/page-component.entity';
import { pageComponentSeedData } from '../seed-data/page-component.seed-data';

export default class PageComponentSeeder implements Seeder {
  public async run(
    dataSource: DataSource
  ): Promise<any> {
    const repository = dataSource.getRepository(PageComponent);
    pageComponentSeedData.forEach(async (data: any) => {
      await repository.save(data);
    });
  }
}
