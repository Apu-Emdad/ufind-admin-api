import { ClassSerializerInterceptor, Controller, Get, Post as PostMethod, Logger, UseGuards, UseInterceptors, Req, Body, Put, Query, ParseIntPipe, Delete, Param, Version } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { Request } from '../../../client/request';

import { HeaderUtil } from '../../../client/header-util';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { DistrictDTO } from './dto/district.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { DistrictService } from './district.service';


@Controller('settings/geo-district')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[Settings] GEO District')
export class DistrictController {
    logger = new Logger(DistrictController.name);

    constructor(private readonly districtService: DistrictService) { }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: DistrictDTO,
    })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'size', required: false, type: Number })
    async getAll(@Req() req: Request): Promise<DistrictDTO[]> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.districtService.findAndCount({
            skip: +pageRequest.page * pageRequest.size,
            take: +pageRequest.size,
            order: pageRequest.sort.asOrder(),
        });
        HeaderUtil.addPaginationHeaders(req.res, new Page(results, count, pageRequest));
        return results;
    }

    @Get('/:id')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'The found record',
        type: DistrictDTO,
    })
    async getOne(@Param('id') id: number): Promise<DistrictDTO> {
        return await this.districtService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create district' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: DistrictDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() districtDTO: DistrictDTO): Promise<DistrictDTO> {
        const created = await this.districtService.save(districtDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'District', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update district with id' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: DistrictDTO,
    })
    @ApiQuery({ name: 'id', required: true, type: Number })
    async updated(@Req() req: Request, @Body() districtDTO: DistrictDTO, @Query('id', ParseIntPipe) id: number): Promise<DistrictDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'district', districtDTO.id);
        return await this.districtService.update(districtDTO, id, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete district' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully deleted.',
    })
    async deleteById(@Req() req: Request, @Param('id') id: number): Promise<DistrictDTO> {
        return await this.districtService.deleteById(id);
    }
}
