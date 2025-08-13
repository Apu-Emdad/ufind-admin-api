import { Module } from '@nestjs/common';
import { BeneficiaryModule } from './beneficiary/beneficiary.module';

// import { I18nLocaleModule } from './i18n-locale/i18n-locale.module';
// import { ProvinceModule } from './geo-province/province.module';
// import { DistrictModule } from './geo-district/district.module';
// import { DsDivisionModule } from './geo-ds-division/ds-division.module';
// import { GramaModule } from './geo-grama/grama.module';

@Module({
  imports: [
    BeneficiaryModule
  ],
  controllers: [],
  providers: [],
})
export class ReportsModule { }
