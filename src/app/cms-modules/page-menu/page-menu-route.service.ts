import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { PageDTO } from '../page/dto/page.dto';

import { PageMapper } from '../page/mapper/page.mapper';
import { CategoryMapper } from '../page-category/mapper/page-category.mapper';

import { PageRepository } from '../page/repository/page.repository';
import { PageCategoryRepository } from '../page-category/repository/page-category.repository';

import { Page } from '../../../entity/page.entity';
import { PageCategory } from '../../../entity/page-category.entity';
import { PageCategoryDTO } from '../page-category/dto/page-category.dto';

@Injectable()
export class PageMenuRouteService {
    logger = new Logger(PageMenuRouteService.name);

    constructor(
        @InjectRepository(Page) private pageRepository: PageRepository,
        @InjectRepository(PageCategory) private categoryRepository: PageCategoryRepository
    ) { }

    async pageRoute(): Promise<any[]> {
        const arr = [
            { end_point: 'api/v1/cms/home', name: 'Home', type: 'home' },
            { end_point: 'api/v1/cms/category/', name: 'Category', type: 'page_categories' },
            { end_point: 'api/v1/cms/page/details/', name: 'Page', type: 'page' },
        ];
        return arr;
    }

    async pagePageMenuLink(type: string) {
        let data: any = []
        if ('page' === type) {
            data = await this.findAllPage();
        } else if ('page_categories' === type) {
            data = await this.findAllCategory();
        }

        return data
    }

    private async findAllPage(): Promise<PageDTO[] | undefined> {
        const resultList = await this.pageRepository
            .createQueryBuilder('pages')
            .select(['pages.slug', 'pages.name'])
            .where('pages.is_active  = :is_active ', { is_active: 1 })
            .andWhere('pages.is_deleted   = :is_deleted  ', { is_deleted: 0 })
            .getMany();

        const pageDTO: PageDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(page => pageDTO.push(PageMapper.fromEntityToDTO(page)));
        }
        return pageDTO;
    }

    private async findAllCategory(): Promise<PageCategoryDTO[] | undefined> {
        const resultList = await this.categoryRepository
            .createQueryBuilder('page_categories')
            .select(['page_categories.slug', 'page_categories.name'])
            .where('page_categories.is_active  = :is_active ', { is_active: 1 })
            .andWhere('page_categories.is_deleted   = :is_deleted  ', { is_deleted: 0 })
            .getMany();

        const categoryDTO: PageCategoryDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(category => categoryDTO.push(CategoryMapper.fromEntityToDTO(category)));
        }
        return categoryDTO;
    }
}
