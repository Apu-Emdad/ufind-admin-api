import { ClassSerializerInterceptor, Controller, Get, Logger, Query, Req, UseGuards, UseInterceptors, Version } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';

import { Request } from '../../client/request';

import { LoggingInterceptor } from '../../client/interceptors/logging.interceptor';

import { AuthGuard, RolesGuard } from '../../security';

import { AuthService } from '../auth/auth.service';
import { ProvinceService } from '../settings/geo-province/province.service';
import { DistrictService } from '../settings/geo-district/district.service';
import { DsDivisionService } from '../settings/geo-ds-division/ds-division.service';

import { IdsDivisionQuery } from './interface/ds-division.interface';


@Controller('common')
@UseGuards(AuthGuard, RolesGuard)
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiBearerAuth()
@ApiTags('[Common] Admin Api')
export class CommonController {
    logger = new Logger(CommonController.name);

    constructor(
        private readonly authService: AuthService,
        private readonly provinceService: ProvinceService,
        private readonly districtService: DistrictService,
        private readonly dsDivisionService: DsDivisionService,
    ) { }

    @Get('menu')
    @Version('1')
    @ApiOperation({ summary: 'Get the role.' })
    @ApiResponse({
        status: 200,
        description: 'role retrieved',
    })
    async getRoleMenus(@Req() req: Request): Promise<any> {
        return await this.authService.getRole(req.user.role_id);
    }

    @Get('geo-province')
    @Version('1')
    @ApiOperation({ summary: 'Get the province.' })
    @ApiResponse({
        status: 200,
        description: 'province retrieved',
    })
    async province(): Promise<any> {
        return await this.provinceService.findAll();
    }

    @Get('geo-district')
    @Version('1')
    @ApiOperation({ summary: 'Get the district.' })
    @ApiQuery({ name: 'geo_province_id', required: true, type: Number })
    @ApiResponse({
        status: 200,
        description: 'district retrieved',
    })
    async district(@Query() query: any): Promise<any> {
        return await this.districtService.findAllByProvinceId(query.geo_province_id);
    }

    @Get('geo-ds-division')
    @Version('1')
    @ApiOperation({ summary: 'Get the ds division.' })
    @ApiQuery({ name: 'geo_province_id', required: true, type: Number })
    @ApiQuery({ name: 'geo_district_id', required: true, type: Number })
    @ApiResponse({
        status: 200,
        description: 'ds division retrieved',
    })
    async upazila(@Query() query: IdsDivisionQuery): Promise<any> {
        return await this.dsDivisionService.findAllByProvinceWithDistrictId(query.geo_province_id, query.geo_district_id);
    }
}
