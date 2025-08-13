import { ClassSerializerInterceptor, Controller, Get, Post as PostMethod, Logger, UseGuards, UseInterceptors, Req, Body, Put, Query, ParseIntPipe, Delete, Param, Version } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { Request } from '../../../client/request';

import { HeaderUtil } from '../../../client/header-util';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { MerchantUserDTO } from './dto/merchant-user.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { MerchantUserService } from './merchant-user.service';
import { UpdateMerchantUserDTO } from './dto/update-merchant-user.dto';


@Controller('user-management/merchant-user')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[User Management] Merchant User')
export class MerchantUserController {
    logger = new Logger('MerchantUserController');

    constructor(private readonly merchantUserService: MerchantUserService) { }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: MerchantUserDTO,
    })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'size', required: false, type: Number })
    async getAll(@Req() req: Request): Promise<{ data: MerchantUserDTO[]; count: number; }> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.merchantUserService.findAndCount({
            skip: (pageRequest.page) * pageRequest.size,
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
        type: MerchantUserDTO,
    })
    async getOne(@Param('id') id: number): Promise<MerchantUserDTO> {
        return await this.merchantUserService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create category' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: MerchantUserDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() merchantUserDTO: MerchantUserDTO): Promise<MerchantUserDTO> {
        const created = await this.merchantUserService.save(merchantUserDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'MerchantUser', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update category with id' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: UpdateMerchantUserDTO,
    })
    @ApiQuery({ name: 'id', required: true, type: Number })
    async updated(@Req() req: Request, @Body() merchantUserDTO: UpdateMerchantUserDTO, @Query('id', ParseIntPipe) id: number): Promise<MerchantUserDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'MerchantUser', merchantUserDTO.id ?? id);
        return await this.merchantUserService.update(merchantUserDTO, merchantUserDTO.id ?? id, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete category' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully deleted.',
    })
    async deleteById(@Req() req: Request, @Param('id') id: number): Promise<MerchantUserDTO> {
        return await this.merchantUserService.deleteById(id);
    }
}
