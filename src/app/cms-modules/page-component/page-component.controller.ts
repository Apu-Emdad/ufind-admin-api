import { ClassSerializerInterceptor, Controller, Get, Post as PostMethod, Logger, UseGuards, UseInterceptors, Req, Body, Put, Query, ParseIntPipe, Delete, Param, Version, HttpCode } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { Request } from '../../../client/request';

import { HeaderUtil } from '../../../client/header-util';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { PageComponentDTO } from './dto/page-component.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';
import { ApiResponseDescription } from '../../../client/interceptors/decorator/api.response.description';

import { PageComponentService } from './page-component.service';


@Controller('cms/page-component')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[CMS] Page Component')
export class PageComponentController {
    logger = new Logger('PageComponentController');

    constructor(private readonly pageComponentService: PageComponentService) { }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: PageComponentDTO,
    })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'size', required: false, type: Number })
    async getAll(@Req() req: Request): Promise<{ data: PageComponentDTO[]; count: number }> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.pageComponentService.findAndCount({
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
        type: PageComponentDTO,
    })
    async getOne(@Param('id') id: number): Promise<PageComponentDTO> {
        return await this.pageComponentService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create page component' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: PageComponentDTO,
    })
    @ApiResponseDescription('The record has been successfully created.')
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() pageComponentDTO: PageComponentDTO): Promise<PageComponentDTO> {
        const created = await this.pageComponentService.save(pageComponentDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'PageComponent', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update page component with id' })
    @ApiResponse({
        status: 202,
        description: 'The record has been successfully updated.',
        type: PageComponentDTO,
    })
    @ApiResponseDescription('The record has been successfully updated')
    @ApiQuery({ name: 'id', required: true, type: Number })
    async updated(@Req() req: Request, @Body() pageComponentDTO: PageComponentDTO, @Query('id', ParseIntPipe) id: number): Promise<PageComponentDTO> {
        HeaderUtil.addEntityUpdatedHeaders(req.res, 'PageComponent', pageComponentDTO.id);
        return await this.pageComponentService.update(pageComponentDTO, id, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete page component' })
    @ApiResponse({
        status: 215,
        description: 'The record has been successfully deleted.',
        type: PageComponentDTO,
    })
    @ApiResponseDescription('The record has been successfully deleted.')
    async deleteById(@Param('id') id: number, @Req() req: Request,): Promise<PageComponentDTO> {
        HeaderUtil.addEntityDeletedHeaders(req.res, 'PageComponent', id);
        return await this.pageComponentService.deleteById(id);
    }
}
