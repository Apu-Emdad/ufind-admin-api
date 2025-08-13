import { ClassSerializerInterceptor, Controller, Get, Post as PostMethod, Logger, UseGuards, UseInterceptors, Req, Body, Put, Query, ParseIntPipe, Delete, Param, Version } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { Request } from '../../../client/request';

import { HeaderUtil } from '../../../client/header-util';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { GramaDTO } from './dto/grama.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { GramaService } from './grama.service';
import { GeoGrama } from '../../../entity/geo.grama.entity';


@Controller('settings/geo-grama')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[Settings] GEO Grama')
export class GramaController {
    logger = new Logger(GramaController.name);

    constructor(private readonly gramaService: GramaService) { }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: GramaDTO,
    })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'size', required: false, type: Number })
    async getAll(@Req() req: Request): Promise<GramaDTO[]> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.gramaService.findAndCount({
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
        type: GramaDTO,
    })
    async getOne(@Param('id') id: number): Promise<GramaDTO> {
        return await this.gramaService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create grama' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: GramaDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() dsDvisionDTO: GramaDTO): Promise<GramaDTO> {
        const created = await this.gramaService.save(dsDvisionDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'Grama', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update ds grama with id' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: GramaDTO,
    })
    @ApiQuery({ name: 'id', required: true, type: Number })
    async updated(@Req() req: Request, @Body() dsDvisionDTO: GramaDTO, @Query('id', ParseIntPipe) id: number): Promise<GramaDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'grama', dsDvisionDTO.id);
        return await this.gramaService.update(dsDvisionDTO, id, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete grama' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully deleted.',
    })
    async deleteById(@Req() req: Request, @Param('id') id: number): Promise<GramaDTO> {
        return await this.gramaService.deleteById(id);
    }

    // Search endpoint
    @Get('search/nearby')
    @Version('1')
    searchNearby(
        @Query('lat') lat: number,
        @Query('lon') lon: number,
        @Query('radius') radius: number,
    ): Promise<GeoGrama[]> {
        return this.gramaService.searchNearby(lat, lon, radius);
    }
}
