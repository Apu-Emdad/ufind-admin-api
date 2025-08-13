import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { ILanguage, languagesSeedData } from '../seed-data/languages.seed-data';
import { Language } from 'src/entity/language.entity';

export default class LanguageSeeder implements Seeder {
  public async run(
    dataSource: DataSource
  ): Promise<any> {
    const repository = dataSource.getRepository(Language);
    languagesSeedData.forEach(async (data: ILanguage) => {
      await repository.save(data);
    });
  }
}
