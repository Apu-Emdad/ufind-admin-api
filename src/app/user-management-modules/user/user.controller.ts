import { ClassSerializerInterceptor, Controller, Get, Post as PostMethod, Logger, UseGuards, UseInterceptors, Req, Body, Put, ParseIntPipe, Delete, Param, Version, Query } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiOperation, ApiQuery, ApiParam } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { Request } from '../../../client/request';

import { HeaderUtil } from '../../../client/header-util';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { UserDTO } from './dto/user.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { UserService } from './user.service';
import { GeneralInfoDTO } from './dto/general-info.dto';
import { uniqueUUIDPlugin } from '../../../entity/plugin/unique-uuid-plugin';


@Controller('user-management/user')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[User Management] User')
export class UserController {
    logger = new Logger(UserController.name);

    constructor(private readonly userService: UserService) { }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: UserDTO,
    })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'size', required: false, type: Number })
    async getAll(@Req() req: Request, @Query() query: any): Promise<UserDTO[]> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.userService.findAndCount({
            skip: +pageRequest.page * pageRequest.size,
            take: +pageRequest.size,
            order: pageRequest.sort.asOrder(),
            q: query.q
        });
        HeaderUtil.addPaginationHeaders(req.res, new Page(results, count, pageRequest));
        return results;
    }

    @Get('/:id')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'The found record',
        type: UserDTO,
    })
    async getOne(@Param('id') id: number): Promise<UserDTO> {
        return await this.userService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create user' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: UserDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() userDTO: UserDTO): Promise<UserDTO> {
        const {
            general_info,
            medical,
            asset,
            income,
        } = userDTO;

        const generalInfoOne: GeneralInfoDTO = userDTO.general_info;

        const newUserDto = {
            ...userDTO,
            ...{
                username: generalInfoOne.contact_number,
                hh_head_name: generalInfoOne.hh_head_name,
                nic_number: generalInfoOne.hh_head_nic_number,
            },
            general_info: { ...general_info, ...{ uuid: userDTO.general_info.uuid ?? uniqueUUIDPlugin(userDTO.general_info.uuid) } },
            medical: { ...medical, ...{ uuid: userDTO.medical.uuid ?? uniqueUUIDPlugin(userDTO.general_info.uuid) } },
            asset: { ...asset, ...{ uuid: userDTO.asset.uuid ?? uniqueUUIDPlugin(userDTO.general_info.uuid) } },
            income: { ...income, ...{ uuid: userDTO.income.uuid ?? uniqueUUIDPlugin(userDTO.general_info.uuid) } },
        }
        const created = await this.userService.save(newUserDto, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'User', created.id);
        return created;
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update user with id' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully updated.',
        type: UserDTO,
    })
    @ApiParam({ name: 'id', required: true, type: Number })
    async updated(@Req() req: Request, @Body() userDTO: UserDTO, @Param('id', ParseIntPipe) id: number): Promise<UserDTO> {
        HeaderUtil.addEntityCreatedHeaders(req.res, 'User', userDTO.id);
        return await this.userService.update(userDTO, id, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete user' })
    @ApiResponse({
        status: 200,
        description: 'The record has been successfully deleted.',
    })
    async deleteById(@Req() req: Request, @Param('id') id: number): Promise<UserDTO> {
        return await this.userService.deleteById(id);
    }
}
