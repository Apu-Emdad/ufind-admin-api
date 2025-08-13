import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { HouseholdInfo } from '../../entity/household-Info.entity';

export default class HouseholdInfoSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<void> {
    // Get the factory for HouseholdInfo
    const householdFactory = factoryManager.get(HouseholdInfo);
    // Generate and save 5 records
    // await householdFactory.saveMany(1);
  }
}

