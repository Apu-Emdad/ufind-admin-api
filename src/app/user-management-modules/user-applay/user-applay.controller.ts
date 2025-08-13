import { ClassSerializerInterceptor, Controller, Get, Post as PostMethod, Logger, UseGuards, UseInterceptors, Req, Body, Param, Version, Query, HttpException, HttpStatus, Res } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiOperation, ApiQuery, ApiProperty } from '@nestjs/swagger';

import { AuthGuard } from '../../../security';

import { Request } from '../../../client/request';

import { HeaderUtil } from '../../../client/header-util';
import { UploadImage } from '../../../shared/utils/upload-image';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { UserApplayDTO } from './dto/user-applay.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { UserApplayService } from './user-applay.service';
import { UserRequestDTO } from './dto/user-request.dto';
import { WbbDTO } from './dto/wbb.dto';


@Controller('user-management/user-applay')
@UseGuards(AuthGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[User Management] User Applay')
export class UserApplayController {
    logger = new Logger(UserApplayController.name);

    constructor(private readonly userApplayService: UserApplayService) { }

    @Get('/image/:path')
    @Version('1')
    @ApiOperation({ summary: 'Get the list of Beneficiary image by path' })
    @ApiResponse({
        status: 200,
        description: 'The found record'
    })
    @ApiResponse({
        status: 404,
        description: 'Record not found'
    })
    async getImage(@Param('path') path: string, @Res() res: any) {
        try {
            const imagePath = await UploadImage.getImage(path);
            return res.sendFile(imagePath);
        } catch (error) {
            throw new HttpException('Image not found', HttpStatus.NOT_FOUND);
        }
    }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: UserApplayDTO,
    })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'size', required: false, type: Number })
    @ApiQuery({ name: 'merchant_user_id', required: true, type: Number })
    @ApiQuery({ name: 'hh_number', required: true, type: String })
    async getAll(@Req() req: Request, @Query() query: any): Promise<{ data: UserApplayDTO[]; count: number; }> {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.userApplayService.findAndCount({
            skip: (pageRequest.page > 0 ? (pageRequest.page - 1) : 0) * pageRequest.size,
            take: +pageRequest.size,
            order: pageRequest.sort.asOrder(),
            merchant_user_id: req.query.merchant_user_id,
            hh_number: req.query.hh_number,
            q: query.q
        });
        HeaderUtil.addPaginationHeaders(req.res, new Page(results, count, pageRequest));
        return { data: results, count };
    }

    @Get('/hh_head')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: UserApplayDTO,
    })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'size', required: false, type: Number })
    @ApiQuery({ name: 'merchant_user_id', required: true, type: Number })
    async getAllhhList(@Req() req: Request, @Query() query: any) {
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.userApplayService.getAllhhList({
            skip: (pageRequest.page > 0 ? (pageRequest.page - 1) : 0) * pageRequest.size,
            take: pageRequest.size,
            order: pageRequest.sort.asOrder(),
            merchant_user_id: req.query.merchant_user_id,
            q: query.q
        });
        HeaderUtil.addPaginationHeaders(req.res, new Page(results, count, pageRequest));
        return { data: results, count };
    }

    @Get('/:id')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'The found record',
        type: UserApplayDTO,
    })
    async getOne(@Param('id') id: number): Promise<UserApplayDTO> {
        return await this.userApplayService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create userApplay Verify' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: UserRequestDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() userDTO: UserRequestDTO): Promise<UserRequestDTO> {

        const created = await this.userApplayService.saveAll(userDTO);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'User', created.id);
        return created;
    }

    @PostMethod('/sync-wbb')
    @Version('1')
    @ApiOperation({ summary: 'Create sync wbb server' })
    @ApiResponse({
        status: 200,
        description: 'The found record',
        type: WbbDTO,
    })
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async syncWbb(@Req() req: Request, @Body() body: WbbDTO): Promise<WbbDTO> {

        const created = await this.userApplayService.mapperWbb(body);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'User', created.id);
        return created;
        // return await this.userApplayService.findById(2);
    }

    // @Put('/:id')
    // @Version('1')
    // @ApiOperation({ summary: 'Update user with id' })
    // @ApiResponse({
    //     status: 200,
    //     description: 'The record has been successfully updated.',
    //     type: UserApplayDTO,
    // })
    // @ApiParam({ name: 'id', required: true, type: Number })
    // async updated(@Req() req: Request, @Body() userDTO: UserApplayDTO, @Param('id', ParseIntPipe) id: number): Promise<UserApplayDTO> {
    //     HeaderUtil.addEntityCreatedHeaders(req.res, 'User', userDTO.id);
    //     return await this.userApplayService.update(userDTO, id, req.user?.id);
    // }

    // @Delete('/:id')
    // @Version('1')
    // @ApiOperation({ summary: 'Delete user' })
    // @ApiResponse({
    //     status: 200,
    //     description: 'The record has been successfully deleted.',
    // })
    // async deleteById(@Req() req: Request, @Param('id') id: number): Promise<UserApplayDTO> {
    //     return await this.userApplayService.deleteById(id);
    // }
}
