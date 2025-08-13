import { HttpException, Injectable, Logger } from '@nestjs/common';
import { Brackets, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { ReportUserApplayDTO } from '../dto/report-user-applay.dto';

import { User } from '../../../entity/user.entity';

import { UserApplayMapper } from '../../user-management-modules/user-applay/mapper/user-applay.mapper';
import { UtilService } from '../../../shared/util.service';



@Injectable()
export class BeneficiaryService {
    logger = new Logger(BeneficiaryService.name);

    constructor(
        @InjectRepository(User) private userRepository: Repository<User>,
        private readonly utilService: UtilService,
    ) { }

    async findAndCount(options: any): Promise<[ReportUserApplayDTO[], number] | undefined> {
        try {
            const startDate = options.startDate;
            const endDate = options.endDate;

            const query = this.userRepository.createQueryBuilder('users')
                .leftJoinAndSelect('users.general_info', 'general_infos')
                .leftJoinAndSelect('users.medical', 'medicales')
                .leftJoinAndSelect('users.asset', 'assets')
                .leftJoinAndSelect('users.income', 'incomes')
                .leftJoinAndSelect('users.education', 'educations')
                .leftJoinAndSelect('users.household_info', 'household_infos')
                .leftJoinAndSelect('household_infos.member_info', 'member_infos')
                .leftJoinAndSelect('users.general_info_applay', 'general_info_applays', 'general_info_applays.user_id = users.id AND general_info_applays.data_approval_status = 0')
                .leftJoinAndSelect('users.medical_applay', 'medical_applays', 'medical_applays.user_id = users.id AND medical_applays.data_approval_status = 0')
                .leftJoinAndSelect('users.asset_applay', 'asset_applays', 'asset_applays.user_id = users.id AND asset_applays.data_approval_status = 0')
                .leftJoinAndSelect('users.income_applay', 'income_applays', 'income_applays.user_id = users.id AND income_applays.data_approval_status = 0')
                .leftJoinAndSelect('users.education_applay', 'education_applays', 'education_applays.user_id = users.id AND education_applays.data_approval_status = 0')
                .leftJoinAndSelect('users.household_info_apply', 'household_info_applies')
                .leftJoinAndSelect('household_info_applies.member_info_apply', 'member_info_applies')
                .select([
                    'users.id',
                    'users.beneficiary_name',
                    'users.nic_number',
                    'users.merchant_user_id',
                    'users.verification_status',
                    'general_infos',
                    'medicales',
                    'assets',
                    'incomes',
                    'educations',
                    'general_info_applays',
                    'medical_applays',
                    'asset_applays',
                    'income_applays',
                    'education_applays',
                    'household_infos',
                    'member_infos',
                    'household_info_applies',
                    'member_info_applies'
                ])
                .skip(options.skip)
                .take(options.take)
                .groupBy('users.household_info_uuid')
                .addGroupBy('member_infos.uuid')
                .addGroupBy('member_info_applies.uuid')
                .where(
                    new Brackets(qb => {
                        qb.where('general_info_applays.data_submit_status = :submit_status', { submit_status: 1 })
                            .orWhere('medical_applays.data_submit_status = :submit_status', { submit_status: 1 })
                            .orWhere('asset_applays.data_submit_status = :submit_status', { submit_status: 1 })
                            .orWhere('income_applays.data_submit_status = :submit_status', { submit_status: 1 })
                            .orWhere('education_applays.data_submit_status = :submit_status', { submit_status: 1 });
                    })
                );

            // Apply BETWEEN search for date filtering
            // Apply BETWEEN search for date filtering
            if (startDate && endDate) {
                const formattedStartDate = new Date(startDate).toISOString();
                const formattedEndDate = new Date(endDate).toISOString();

                query.andWhere(new Brackets(qb => {
                    qb.where('general_info_applays.created_at BETWEEN :startDate AND :endDate', { startDate: formattedStartDate, endDate: formattedEndDate })
                        .orWhere('medical_applays.created_at BETWEEN :startDate AND :endDate', { startDate: formattedStartDate, endDate: formattedEndDate })
                        .orWhere('asset_applays.created_at BETWEEN :startDate AND :endDate', { startDate: formattedStartDate, endDate: formattedEndDate })
                        .orWhere('income_applays.created_at BETWEEN :startDate AND :endDate', { startDate: formattedStartDate, endDate: formattedEndDate })
                        .orWhere('education_applays.created_at BETWEEN :startDate AND :endDate', { startDate: formattedStartDate, endDate: formattedEndDate });
                }));
            }

            const [resultList, count] = await query.getManyAndCount();
            const userDTO: ReportUserApplayDTO[] = [];
            if (resultList && resultList[0]) {
                resultList.forEach(category => userDTO.push(UserApplayMapper.fromEntityToDTO(category)));
            }
            return [userDTO, count]
        } catch (error) {
            throw new HttpException(this.utilService.getErrorResponse(error.message, ''), error?.status || 404);
        }
    }
}
