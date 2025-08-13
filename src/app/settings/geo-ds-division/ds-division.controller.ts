import { ClassSerializerInterceptor, Controller, Get, Post as PostMethod, Logger, UseGuards, UseInterceptors, Req, Body, Put, Query, ParseIntPipe, Delete, Param, Version } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { Request } from '../../../client/request';

import { HeaderUtil } from '../../../client/header-util';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { DsDivisionionDTO } from './dto/ds-division.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { DsDivisionService } from './ds-division.service';
import { GeoDsDivision } from '../../../entity/geo.ds-division.entity';


@Controller('settings/geo-ds-division')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[Settings] GEO Ds Dvision')
export class DsDivisionController {
    logger = new Logger(DsDivisionController.name);

    constructor(private readonly dsDvisionService: DsDivisionService) { }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: DsDivisionionDTO,
    })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'size', required: false, type: Number })
    async getAll(@Req() req: Request): Promise<DsDivisionionDTO[]> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.dsDvisionService.findAndCount({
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
        type: DsDivisionionDTO,
    })
    async getOne(@Param('id') id: number): Promise<DsDivisionionDTO> {
        return await this.dsDvisionService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create ds dvision' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: DsDivisionionDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() dsDvisionDTO: DsDivisionionDTO): Promise<DsDivisionionDTO> {
        const created = await this.dsDvisionService.save(dsDvisionDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'DsDvision', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update ds dvision with id' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: DsDivisionionDTO,
    })
    @ApiQuery({ name: 'id', required: true, type: Number })
    async updated(@Req() req: Request, @Body() dsDvisionDTO: DsDivisionionDTO, @Query('id', ParseIntPipe) id: number): Promise<DsDivisionionDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'ds dvision', dsDvisionDTO.id);
        return await this.dsDvisionService.update(dsDvisionDTO, id, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete ds dvision' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully deleted.',
    })
    async deleteById(@Req() req: Request, @Param('id') id: number): Promise<DsDivisionionDTO> {
        return await this.dsDvisionService.deleteById(id);
    }

    // Search endpoint
    @Get('search/nearby')
    @Version('1')
    searchNearby(
        @Query('lat') lat: number,
        @Query('lon') lon: number,
        @Query('radius') radius: number,
    ): Promise<GeoDsDivision[]> {
        return this.dsDvisionService.searchNearby(lat, lon, radius);
    }
}
