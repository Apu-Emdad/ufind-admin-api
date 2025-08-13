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
    ParseIntPipe,
    Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiOperation, ApiTags, ApiQuery } from '@nestjs/swagger';

import { RoleDTO } from './dto/role.dto';

import { HeaderUtil } from '../../../client/header-util';

import { Request } from '../../../client/request';
import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { AuthGuard, RolesGuard } from '../../../security';

import { RoleService } from './role.service';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

@Controller('user-management/roles')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[User Management] Admin Roles')
export class RoleController {
    logger = new Logger('RoleController');

    constructor(private readonly roleService: RoleService) { }

    @Get('/')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: RoleDTO,
    })
    async getAll(@Req() req: Request): Promise<RoleDTO[]> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.roleService.findAndCount({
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
        type: RoleDTO,
    })
    async getOne(@Param('id') id: number): Promise<RoleDTO> {
        return await this.roleService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create role' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: RoleDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() roleDTO: RoleDTO): Promise<RoleDTO> {
        const created = await this.roleService.save(roleDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'Role', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update role with id' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: RoleDTO,
    })
    @ApiQuery({ name: 'id', required: true, type: Number })
    async putId(@Req() req: Request, @Body() roleDTO: RoleDTO, @Query('id', ParseIntPipe) id: number): Promise<RoleDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'Role', roleDTO.id ?? id);
        return await this.roleService.update(roleDTO, roleDTO.id ?? id, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete role' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully deleted.',
    })
    async deleteById(@Req() req: Request, @Param('id') id: number): Promise<RoleDTO> {
        return await this.roleService.deleteById(id);
    }
}
