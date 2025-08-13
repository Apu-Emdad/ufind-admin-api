import { ClassSerializerInterceptor, Controller, Get, Logger, UseGuards, UseInterceptors, Req, Version } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

import { AuthGuard, RolesGuard } from '../../../security';

import { Request } from '../../../client/request';

import { HeaderUtil } from '../../../client/header-util';
import { Page, PageRequest } from '../../../entity/base/pagination.entity';

import { ReportUserApplayDTO } from '../dto/report-user-applay.dto';

import { LoggingInterceptor } from '../../../client/interceptors/logging.interceptor';

import { BeneficiaryService } from './beneficiary.service';


@Controller('reports/beneficiary')
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@UseInterceptors(LoggingInterceptor, ClassSerializerInterceptor)
@ApiTags('[Reports] Beneficiary')
export class BeneficiaryController {
    logger = new Logger(BeneficiaryController.name);

    constructor(private readonly beneficiaryService: BeneficiaryService) { }

    @Get('/')
    @Version('1')
    @ApiOperation({ summary: 'List all records' })
    @ApiResponse({
        status: 200,
        description: 'List all records',
    })
    @ApiQuery({ name: 'size', required: false, type: Number })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'end_date', required: false, type: String, example: '2025/02/20' })
    @ApiQuery({ name: 'start_date', required: false, type: String, example: '2024/01/22' })
    async getAll(@Req() req: Request): Promise<{ data: ReportUserApplayDTO[]; count: number; }> {
        console.log("req.query", req.query);
        const pageRequest: PageRequest = new PageRequest(req.query.page, req.query.size, req.query.sort);
        const [results, count] = await this.beneficiaryService.findAndCount({
            skip: (pageRequest.page > 0 ? pageRequest.page - 1 : pageRequest.page) * pageRequest.size,
            take: pageRequest.size,
            order: pageRequest.sort.asOrder(),
            startDate: req.query.start_date,
            endDate: req.query.end_date,
        });
        HeaderUtil.addPaginationHeaders(req.res, new Page(results, count, pageRequest));
        return { data: results, count };
    }

}
