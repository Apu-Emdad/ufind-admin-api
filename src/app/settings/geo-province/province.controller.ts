import { ClassSerializerInterceptor, Controller, Get, Post as PostMethod, Logger, UseGuards, UseInterceptors, Req, Body, Put, Query, ParseIntPipe, Delete, Param, Version } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { Request } from '../../../client/request';

import { HeaderUtil } from '../../../client/header-util';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { ProvinceDTO } from './dto/province.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { ProvinceService } from './province.service';
import { GeoProvince } from '../../../entity/geo.province.entity';


@Controller('settings/geo-province')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[Settings] GEO Province')
export class ProvinceController {
    logger = new Logger(ProvinceController.name);

    constructor(private readonly provinceService: ProvinceService) { }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: ProvinceDTO,
    })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'size', required: false, type: Number })
    async getAll(@Req() req: Request): Promise<ProvinceDTO[]> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.provinceService.findAndCount({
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
        type: ProvinceDTO,
    })
    async getOne(@Param('id') id: number): Promise<ProvinceDTO> {
        return await this.provinceService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create province' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: ProvinceDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() provinceDTO: ProvinceDTO): Promise<ProvinceDTO> {
        const created = await this.provinceService.save(provinceDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'Province', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update province with id' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: ProvinceDTO,
    })
    @ApiQuery({ name: 'id', required: true, type: Number })
    async updated(@Req() req: Request, @Body() provinceDTO: ProvinceDTO, @Query('id', ParseIntPipe) id: number): Promise<ProvinceDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'province', provinceDTO.id);
        return await this.provinceService.update(provinceDTO, id, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete province' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully deleted.',
    })
    async deleteById(@Req() req: Request, @Param('id') id: number): Promise<ProvinceDTO> {
        return await this.provinceService.deleteById(id);
    }

    // Search endpoint
    @Get('search/nearby')
    @Version('1')
    searchNearby(
        @Query('lat') lat: number,
        @Query('lon') lon: number,
        @Query('radius') radius: number
    ): Promise<GeoProvince[]> {
        return this.provinceService.searchNearby(lat, lon, radius);
    }
}
