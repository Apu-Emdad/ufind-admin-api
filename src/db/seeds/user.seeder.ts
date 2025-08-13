// import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { User } from 'src/entity/user.entity';
import { usersSeedData } from '../seed-data/user.seed-data';
import { bcryptedPassword } from 'src/security';

export default class UserSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    const repository = dataSource.getRepository(User);
    // await repository.clear();

    // for (const user of usersSeedData) {
    //   user.password = await bcryptedPassword(user.password);
    //   await repository.save(user as any);
    // }

    // const users = await userFactory.generate(10);
    // const userFactory = factoryManager.get(User);
    // // save 1 factory generated entity, to the database
    // await userFactory.save();
    // console.log(userFactory);

    // const user = await factoryManager(User).seed(); 

    // save 5 factory generated entities, to the database
    // await userFactory.saveMany(1);
  }
}
