import {
    Body,
    ClassSerializerInterceptor,
    Controller,
    Delete,
    Get,
    Logger,
    Param,
    Post as PostMethod,
    Put,
    UseGuards,
    Req,
    UseInterceptors,
    Version,
    Query,
    ParseIntPipe,
} from '@nestjs/common';

import { ApiBearerAuth, ApiTags, ApiResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';

import { HeaderUtil } from '../../../client/header-util';
import { Request } from '../../../client/request';

import { AuthGuard, RolesGuard } from '../../../security';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { PermissionTypeDTO } from './dto/permission-type.dto';

import { PermissionTypeService } from './permission-type.service';

@Controller('user-management/permission-types')
@UseGuards(AuthGuard, RolesGuard)
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiBearerAuth()
@ApiTags('[User Management] Permission Types')
export class PermissionTypeController {
    logger = new Logger('PermissionTypeController');

    constructor(private readonly permissionTypeService: PermissionTypeService) { }

    @Get('/')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'List all permission type records',
        type: PermissionTypeDTO,
    })
    async getAll(@Req() req: Request): Promise<PermissionTypeDTO[]> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.permissionTypeService.findAndCount({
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
        type: PermissionTypeDTO,
    })
    async getOne(@Param('id') id: number): Promise<PermissionTypeDTO> {
        return await this.permissionTypeService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create permissionType' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: PermissionTypeDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() permissionTypeDTO: PermissionTypeDTO): Promise<PermissionTypeDTO> {
        const created = await this.permissionTypeService.save(permissionTypeDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'PermissionType', created.id);
        return created;
    }

    @Put('/')
    @Version('1')
    @ApiOperation({ summary: 'Update permissionType' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: PermissionTypeDTO,
    })
    @ApiQuery({ name: 'id', required: true, type: Number })
    async put(@Req() req: Request, @Body() permissionTypeDTO: PermissionTypeDTO, @Query('id', ParseIntPipe) id: number): Promise<PermissionTypeDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'PermissionType', permissionTypeDTO.id ?? id);
        return await this.permissionTypeService.update(permissionTypeDTO, id, req.user?.id);
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update permissionType with id' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: PermissionTypeDTO,
    })
    @ApiQuery({ name: 'id', required: true, type: Number })
    async putId(@Req() req: Request, @Body() permissionTypeDTO: PermissionTypeDTO, @Query('id', ParseIntPipe) id: number): Promise<PermissionTypeDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'PermissionType', permissionTypeDTO.id ?? id);
        return await this.permissionTypeService.update(permissionTypeDTO, id, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete permissionType' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully deleted.',
    })
    async deleteById(@Param('id') id: number): Promise<PermissionTypeDTO> {
        return await this.permissionTypeService.deleteById(id);
    }
}
