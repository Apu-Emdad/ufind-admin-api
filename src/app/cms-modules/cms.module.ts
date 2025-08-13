import { Module } from '@nestjs/common';

import { PageComponentModule } from './page-component/page-component.module';
import { PageCategoryModule } from './page-category/page-category.module';
import { PageModule } from './page/page.module';
import { PageMenuModule } from './page-menu/page-menu.module';


@Module({
  imports: [
    PageComponentModule,
    PageCategoryModule,
    PageModule,
    PageMenuModule
  ],
  controllers: [],
  providers: [],
})
export class CmsModule { }
