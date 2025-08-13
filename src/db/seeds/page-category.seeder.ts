import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { pageCategorySeedData } from '../seed-data/page-category.seed-data';
import { PageCategory } from 'src/entity/page-category.entity';

export default class PageCategorySeeder implements Seeder {
  public async run(
    dataSource: DataSource
  ): Promise<any> {
    // await dataSource.query('TRUNCATE page_categories');
    const repository = dataSource.getRepository(PageCategory);
    pageCategorySeedData.forEach(async (data: any) => {
      await repository.save(data);
    });
    // await repository.insert(pageCategorySeedData);
  }
}
