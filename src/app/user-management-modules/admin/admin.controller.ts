import {
    Body,
    Controller,
    Delete,
    Get,
    Logger,
    Param,
    Post,
    Put,
    UseGuards,
    Req,
    UseInterceptors,
    ClassSerializerInterceptor,
    Version,
    ParseIntPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiOperation, ApiTags, ApiParam } from '@nestjs/swagger';

import { AdminDTO } from './dto/admin.dto';

import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { Request } from '../../../client/request';
import { HeaderUtil } from '../../../client/header-util';
import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { AuthGuard, RolesGuard } from '../../../security';

import { AdminService } from './admin.service';

@Controller('user-management/admins')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[User Management] Admin Resource')
export class AdminController {
    logger = new Logger(AdminController.name);

    constructor(private readonly adminService: AdminService) { }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'Get the list of users' })
    @ApiResponse({
        status: 200,
        description: 'List all users',
        type: AdminDTO,
    })
    async getAllAdmins(@Req() req: Request) {
        const sortField = req.query.sort;
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, sortField);
        const [results, count] = await this.adminService.findAndCount({
            skip: +pageRequest.page * pageRequest.size,
            take: +pageRequest.size,
            order: pageRequest.sort.asOrder(),
        });
        HeaderUtil.addPaginationHeaders(req.res, new Page(results, count, pageRequest));
        return results;
    }

    @Post('/')
    @Version('1')
    @ApiOperation({ summary: 'Create admin' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: AdminDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async createAdmin(@Req() req: Request, @Body() userDTO: AdminDTO): Promise<AdminDTO> {
        const created = await this.adminService.save(userDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'Admin', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update admin' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: AdminDTO,
    })
    @ApiParam({ name: 'id', required: true, type: Number })
    async updateAdmin(@Req() req: Request, @Body() userDTO: AdminDTO, @Param('id', ParseIntPipe) id: number): Promise<AdminDTO> {
        const userOnDb = await this.adminService.find({ where: { id: id } });
        if (userOnDb && userOnDb.id) {
            userDTO.id = userOnDb.id;
        } else {
            userDTO.password = userDTO.username;
        }
        return await this.adminService.update(userDTO, req.user?.id);
    }

    @Get('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Get admin by id' })
    @ApiResponse({
        status: 200,
        description: 'The found record',
        type: AdminDTO,
    })
    async getAdmin(@Param('id') id: number): Promise<AdminDTO> {
        return await this.adminService.find({ where: { id: id } });
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete admin' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully deleted.',
        type: AdminDTO,
    })
    async deleteAdmin(@Param('id') id: number): Promise<AdminDTO> {
        return await this.adminService.delete(id);
    }
}
