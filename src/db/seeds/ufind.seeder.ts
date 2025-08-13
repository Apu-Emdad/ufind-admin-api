import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';

import { MerchantUser } from 'src/entity/merchant-user.entity';
import { GeneralInfo } from 'src/entity/general-info.entity';
import { GeoProvince } from 'src/entity/geo.province.entity';
import { GeoDistrict } from 'src/entity/geo.district.entity';
import { GeoDsDivision } from 'src/entity/geo.ds-division.entity';
import { GeoGrama } from 'src/entity/geo.grama.entity';
import { User } from 'src/entity/user.entity';
import { Asset } from 'src/entity/asset.entity';
import { Income } from 'src/entity/income.entity';
import { Medical } from 'src/entity/medical.entity';

import { generalInfoSeedData } from '../seed-data/general-infos.seed-data';
import { merchantUsersSeedData } from '../seed-data/merchant-user.seed-data';
import { geoProvinceSeedData } from '../seed-data/geo-province.seed-data';
import { geoDistrictSeedData } from '../seed-data/geo-district.seed-data';
import { geoGramaSeedData } from '../seed-data/geo-grama.seed-data';
import { geoDsDivisionSeedData } from '../seed-data/geo-ds-division.seed-data';
import { usersSeedData } from '../seed-data/user.seed-data';
import { assetsSeedData } from '../seed-data/asset.seed-data';
import { incomeSeedData } from '../seed-data/income.seed-data';
import { medicalSeedData } from '../seed-data/medical.seed-data';

import { DistrictMapper } from 'src/app/settings/geo-district/mapper/district.mapper';
import { DsDivisionMapper } from 'src/app/settings/geo-ds-division/mapper/ds-division.mapper';

export default class GeneralInfoSeeder implements Seeder {
  public async run(
    dataSource: DataSource
  ): Promise<any> {

    // const repositoryGeneralInfo = dataSource.getRepository(GeneralInfo);
    // const repositoryAsset = dataSource.getRepository(Asset);
    // const repositoryIncome = dataSource.getRepository(Income);
    // const repositoryMedical = dataSource.getRepository(Medical);

    // const repositoryMerchantUser = dataSource.getRepository(MerchantUser);
    // const repositoryUser = dataSource.getRepository(User);

    // const repositoryGeoProvince = dataSource.getRepository(GeoProvince);
    // const repositoryGeoDistrict = dataSource.getRepository(GeoDistrict);
    // const repositoryGeoDsDivision = dataSource.getRepository(GeoDsDivision);
    // const repositoryGeoGrama = dataSource.getRepository(GeoGrama);

    // for (const geoProvince of geoProvinceSeedData) {
    //   await repositoryGeoProvince.save(geoProvince as any);
    // }

    // for (const geoDistrict of geoDistrictSeedData) {
    //   const district = DistrictMapper.fromDTOtoEntity(geoDistrict as any);
    //   district.date = new Date(geoDistrict.date);
    //   district.valid_on = new Date(geoDistrict.valid_on);
    //   await repositoryGeoDistrict.save(district);
    // }

    // for (const geoDsDivision of geoDsDivisionSeedData) {

    //   const dsDivision = DsDivisionMapper.fromDTOtoEntity(geoDsDivision as any);
    //   dsDivision.date = new Date(dsDivision.date);
    //   dsDivision.valid_on = new Date(dsDivision.valid_on);
    //   await repositoryGeoDsDivision.save(dsDivision);
    // }

    // for (const geoGrama of geoGramaSeedData) {
    //   await repositoryGeoGrama.save(geoGrama as any);
    // }

    // for (const user of merchantUsersSeedData) {
    //   await repositoryMerchantUser.save(user as any);
    // }

    // for (const user of usersSeedData) {
    //   await repositoryUser.save(user as any);
    // }

    // for (const generalInfo of generalInfoSeedData) {
    //   await repositoryGeneralInfo.save(generalInfo as any);
    // }

    // for (const asset of assetsSeedData) {
    //   await repositoryAsset.save(asset as any);
    // }

    // for (const income of incomeSeedData) {
    //   await repositoryIncome.save(income as any);
    // }

    // for (const medical of medicalSeedData) {
    //   await repositoryMedical.save(medical as any);
    // }
  }
}
