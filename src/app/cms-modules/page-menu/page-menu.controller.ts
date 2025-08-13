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
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiResponse, ApiOperation } from '@nestjs/swagger';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';
import { ApiResponseDescription } from '../../../client/interceptors/decorator/api.response.description';

import { AuthGuard, RolesGuard } from '../../../security';

import { HeaderUtil } from '../../../client/header-util';
import { Request } from '../../../client/request';

import { PageMenuDTO } from './dto/page-menu.dto';
import { PageMenuService } from './page-menu.service';
import { PageMenuRouteService } from './page-menu-route.service';


@Controller('cms/page-menus')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[CMS] Page Menu')
export class PageMenuController {
    logger = new Logger(PageMenuController.name);

    constructor(
        private readonly menuService: PageMenuService,
        private readonly menuRouteService: PageMenuRouteService,
    ) { }

    @Get('/')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'List all records',
        type: PageMenuDTO,
    })
    async getAll(): Promise<PageMenuDTO[]> {
        const [results] = await this.menuService.findAndCount();
        return results;
    }

    @Get('/page-route')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'List all page route records',
    })
    async pageRoute(): Promise<any[]> {
        const results = await this.menuRouteService.pageRoute();
        return results;
    }

    @Get('/page-route/:type')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'The found page route records',
    })
    async pagePageMenuLink(@Param('type') type: string): Promise<any[]> {
        const results = await this.menuRouteService.pagePageMenuLink(type);
        return results;
    }

    @Get('/:id')
    @Version('1')
    @ApiResponse({
        status: 200,
        description: 'The found record',
        type: PageMenuDTO,
    })
    async getOne(@Param('id') id: number): Promise<PageMenuDTO> {
        return await this.menuService.findById(id);
    }

    @PostMethod('/')
    @Version('1')
    @ApiOperation({ summary: 'Create menu' })
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: PageMenuDTO,
    })
    @ApiResponseDescription('The record has been successfully created.')
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    async post(@Req() req: Request, @Body() menuDTO: PageMenuDTO): Promise<PageMenuDTO> {
        const created = await this.menuService.save(menuDTO, req.user?.id);
        HeaderUtil.addEntityCreatedHeaders(req.res, 'PageMenu', created.id);
        return created;
    }

    @Put('/')
    @Version('1')
    @ApiOperation({ summary: 'Update menu' })
    @ApiResponse({
        status: 202,
        description: 'The record has been successfully updated.',
        type: PageMenuDTO,
    })
    @ApiResponseDescription('The record has been successfully updated.')
    async put(@Req() req: Request, @Body() menuDTO: PageMenuDTO): Promise<PageMenuDTO> {
        HeaderUtil.addEntityUpdatedHeaders(req.res, 'PageMenu', menuDTO.id);
        return await this.menuService.update(menuDTO, req.user?.id);
    }

    @Put('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Update menu with id' })
    @ApiResponse({
        status: 202,
        description: 'The record has been successfully updated.',
        type: PageMenuDTO,
    })
    @ApiResponseDescription('The record has been successfully updated.')
    async putId(@Req() req: Request, @Body() menuDTO: PageMenuDTO): Promise<PageMenuDTO> {
        HeaderUtil.addEntityUpdatedHeaders(req.res, 'PageMenu', menuDTO.id);
        return await this.menuService.update(menuDTO, req.user?.id);
    }

    @Delete('/:id')
    @Version('1')
    @ApiOperation({ summary: 'Delete menu' })
    @ApiResponse({
        status: 215,
        description: 'The record has been successfully deleted.',
    })
    @ApiResponseDescription('The record has been successfully deleted.')
    async deleteById(@Req() req: Request, @Param('id') id: number): Promise<PageMenuDTO> {
        HeaderUtil.addEntityDeletedHeaders(req.res, 'PageMenu', id);
        return await this.menuService.deleteById(id);
    }
}
