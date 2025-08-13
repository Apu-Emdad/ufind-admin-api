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

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { AuthGuard, RolesGuard } from '../../../security';

import { HeaderUtil } from '../../../client/header-util';
import { Request } from '../../../client/request';

import { AdminMenuDTO } from './dto/admin-menu.dto';
import { AdminMenuService } from './admin-menu.service';


@Controller('user-management/menus')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[User Management] Admin Menu')
export class AdminMenuController {
    logger = new Logger('AdminMenuController');

    constructor(private readonly adminMenuService: AdminMenuService) { }

    @Get('/')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: AdminMenuDTO,
    })
    async getAll(): Promise<AdminMenuDTO[]> {
        const [results] = await this.adminMenuService.findAndCount();
        return results;
    }

    @Get('/:id')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'The found record',
        type: AdminMenuDTO,
    })
    async getOne(@Param('id') id: number): Promise<AdminMenuDTO> {
        return await this.adminMenuService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create menu' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: AdminMenuDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() menuDTO: AdminMenuDTO): Promise<AdminMenuDTO> {
        const created = await this.adminMenuService.save(menuDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'Menu', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update menu' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: AdminMenuDTO,
    })
    @ApiQuery({ name: 'id', required: true, type: Number })
    async put(@Req() req: Request, @Body() menuDTO: AdminMenuDTO, @Query('id', ParseIntPipe) id: number): Promise<AdminMenuDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'Menu', menuDTO.id ?? id);
        return await this.adminMenuService.update(menuDTO, menuDTO.id ?? id, req.user?.id);
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update menu with id' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: AdminMenuDTO,
    })
    async putId(@Req() req: Request, @Body() menuDTO: AdminMenuDTO): Promise<AdminMenuDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'Menu', menuDTO.id);
        return await this.adminMenuService.update(menuDTO, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete menu' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully deleted.',
    })
    async deleteById(@Req() req: Request, @Param('id') id: number): Promise<AdminMenuDTO> {
        return await this.adminMenuService.deleteById(id);
    }
}
