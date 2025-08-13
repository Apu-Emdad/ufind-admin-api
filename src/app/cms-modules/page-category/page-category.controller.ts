import { ClassSerializerInterceptor, Controller, Get, Post as PostMethod, Logger, UseGuards, UseInterceptors, Req, Body, Put, Query, ParseIntPipe, Delete, Param, Version } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { Request } from '../../../client/request';

import { HeaderUtil } from '../../../client/header-util';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { PageCategoryDTO } from './dto/page-category.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';
import { ApiResponseDescription } from '../../../client/interceptors/decorator/api.response.description';

import { PageCategoryService } from './page-category.service';


@Controller('cms/page-category')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[CMS] Page Category')
export class PageCategoryController {
    logger = new Logger(PageCategoryController.name);

    constructor(private readonly categoryService: PageCategoryService) { }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: PageCategoryDTO,
    })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'size', required: false, type: Number })
    async getAll(@Req() req: Request): Promise<{ data: PageCategoryDTO[]; count: number }> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.categoryService.findAndCount({
            skip: +pageRequest.page * pageRequest.size,
            take: +pageRequest.size,
            order: pageRequest.sort.asOrder(),
        });
        HeaderUtil.addPaginationHeaders(req.res, new Page(results, count, pageRequest));
        return { data: results, count };
    }

    @Get('/:id')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'The found record',
        type: PageCategoryDTO,
    })
    async getOne(@Param('id') id: number): Promise<PageCategoryDTO> {
        return await this.categoryService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create category' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: PageCategoryDTO,
    })
    @ApiResponseDescription('The record has been successfully created.')
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() categoryDTO: PageCategoryDTO): Promise<PageCategoryDTO> {
        const created = await this.categoryService.save(categoryDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'Category', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update category with id' })
    @ApiResponse({
        status: 202,
        description: 'The record has been successfully updated.',
        type: PageCategoryDTO,
    })
    @ApiResponseDescription('The record has been successfully updated.')
    @ApiQuery({ name: 'id', required: true, type: Number })
    async updated(@Req() req: Request, @Body() categoryDTO: PageCategoryDTO, @Query('id', ParseIntPipe) id: number): Promise<PageCategoryDTO> {
        HeaderUtil.addEntityUpdatedHeaders(req.res, 'Category', categoryDTO.id);
        return await this.categoryService.update(categoryDTO, id, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete category' })
    @ApiResponse({
        status: 215,
        description: 'The record has been successfully deleted.',
    })
    @ApiResponseDescription('The record has been successfully deleted.')
    async deleteById(@Req() req: Request, @Param('id') id: number): Promise<PageCategoryDTO> {
        HeaderUtil.addEntityDeletedHeaders(req.res, 'Category', id);
        return await this.categoryService.deleteById(id);
    }
}
