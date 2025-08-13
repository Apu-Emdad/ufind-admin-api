import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { UserApplayDTO } from './dto/user-applay.dto';
import { MemberInfoApplyDTO } from './dto/member-info-apply.dto';

import { UserApplayMapper } from './mapper/user-applay.mapper';
import { UserWbbMapper } from './mapper/user-wbb-mapper';
import { integrationMapping } from './mapper/integration-mapping';
import { integrationMappingItem } from './mapper/integration-mapping-item';
import { DateTimeConvert } from '../../../shared/convert/date-time-convert';

import { User } from '../../../entity/user.entity';
import { Brackets, EntityManager, Repository } from 'typeorm';
import { UserRequestDTO } from './dto/user-request.dto';
import { UserRequesMapper } from './mapper/user-request.mapper';
import { Asset } from '../../../entity/asset.entity';
import { Income } from '../../../entity/income.entity';
import { Medical } from '../../../entity/medical.entity';
import { GeneralInfoApplay } from '../../../entity/general-info-applay.entity';
import { AssetApplay } from '../../../entity/asset-applay.entity';
import { IncomeApplay } from '../../../entity/income-applay.entity';
import { MedicalApplay } from '../../../entity/medical-applay.entity';
import { UtilService } from '../../../shared/util.service';
import { GeneralInfo } from '../../../entity/general-info.entity';
import { Education } from '../../../entity/education.entity';
import { EducationApplay } from '../../../entity/education-apply.entity';
import { HouseholdInfo } from 'src/entity/household-Info.entity';
import { HouseholdInfoApply } from 'src/entity/household-Info-apply.entity';
import { MemberInfoApply } from 'src/entity/member-info-apply.entity';
import { MemberInfo } from 'src/entity/member-info.entity';

@Injectable()
export class UserApplayService {
    logger = new Logger(UserApplayService.name);

    constructor(
        private readonly entityManager: EntityManager,
        @InjectRepository(User) private userRepository: Repository<User>,
        @InjectRepository(GeneralInfo) private generalInfoRepository: Repository<GeneralInfo>,
        // @InjectRepository(Asset) private assetRepository: Repository<Asset>,
        // @InjectRepository(Income) private incomeRepository: Repository<Income>,
        // @InjectRepository(Medical) private medicalRepository: Repository<Medical>,
        // @InjectRepository(GeneralInfoApplay) private generalInfoApplayRepository: Repository<GeneralInfoApplay>,
        // @InjectRepository(AssetApplay) private assetApplayRepository: Repository<AssetApplay>,
        // @InjectRepository(IncomeApplay) private incomeApplayRepository: Repository<IncomeApplay>,
        // @InjectRepository(MedicalApplay) private medicalApplayRepository: Repository<MedicalApplay>,
        @InjectRepository(HouseholdInfo) private householdInfoRepository: Repository<HouseholdInfo>,
        @InjectRepository(HouseholdInfoApply) private householdInfoApplyRepository: Repository<HouseholdInfoApply>,
        @InjectRepository(MemberInfo) private memberInfoRepository: Repository<MemberInfo>,
        @InjectRepository(MemberInfoApply) private memberInfoApplyRepository: Repository<MemberInfoApply>,
        private readonly utilService: UtilService,
    ) { }

    async getAllhhList(options: any): Promise<[UserApplayDTO[], number]> {
        const query = this.householdInfoRepository.createQueryBuilder('household_infos')
            .select([
                'household_infos.id',
                'household_infos.uuid',
                'household_infos.hh_number',
                'household_infos.merchant_user_id',
                'member_infos.uuid',
                'member_infos.full_name',
                'member_infos.address',
                'member_infos.household_info_uuid'
            ])
            .addSelect(subQuery => {
                return subQuery
                    .select('COUNT(member_infos.uuid)')
                    .from(MemberInfo, 'member_infos')
                    .where('member_infos.household_info_uuid = household_infos.uuid');
            }, 'total_hh_count')
            .addSelect(subQuery => {
                return subQuery
                    .select('COUNT(member_info_apply.uuid)')
                    .from(MemberInfoApply, 'member_info_apply')
                    .where('member_info_apply.household_info_uuid = household_infos.uuid')
                    .andWhere('member_info_apply.data_submit_status = 1');
            }, 'total_apply_hh_count')
            .leftJoin(MemberInfo, 'member_infos', 'member_infos.household_info_uuid = household_infos.uuid AND member_infos.is_hh_head = 1')
            .orderBy('household_infos.id', 'DESC')
            .andWhere('household_infos.merchant_user_id = :merchant_user_id', { merchant_user_id: options.merchant_user_id })
            .groupBy('household_infos.uuid')
            .addGroupBy('member_infos.household_info_uuid');

        const count = await query.getCount();
        if (options.take && (options.skip || options.skip === 0)) {
            query.take(options.take).skip(options.skip);
        }

        const resultList = await query.getRawMany();

        return [resultList, count];
    }

    async findAndCount(options: any): Promise<[UserApplayDTO[], number]> {
        // const [resultList, count] = await this.userRepository.findAndCount(options);
        const query = this.userRepository.createQueryBuilder('users')
            .leftJoinAndSelect('users.general_info', 'general_infos')
            .leftJoinAndSelect('users.medical', 'medicales')
            .leftJoinAndSelect('users.asset', 'assets')
            .leftJoinAndSelect('users.income', 'incomes')
            .leftJoinAndSelect('users.education', 'educations')
            .leftJoinAndSelect('users.general_info_applay', 'general_info_applays')
            .leftJoinAndSelect('users.medical_applay', 'medical_applays')
            .leftJoinAndSelect('users.asset_applay', 'asset_applays')
            .leftJoinAndSelect('users.income_applay', 'income_applays')
            .leftJoinAndSelect('users.education_applay', 'education_applays')
            .leftJoinAndSelect('users.household_info', 'household_infos')
            .leftJoinAndSelect('household_infos.member_info', 'member_infos')
            .leftJoinAndSelect('users.household_info_apply', 'household_info_applies')
            .leftJoinAndSelect('household_info_applies.member_info_apply', 'member_info_applies')
            .select([
                'users.id',
                'users.beneficiary_name',
                'users.nic_number',
                'users.merchant_user_id',
                'users.verification_status',
                'users.apply_status',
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
                'member_info_applies',
            ])
            .skip(options.skip)
            .take(options.take)
            .orderBy('users.id', 'DESC')
            .groupBy('users.household_info_uuid')
            .addGroupBy('member_infos.uuid')
            .addGroupBy('member_info_applies.uuid')
            .where('general_info_applays.data_submit_status = :submit_status', { submit_status: 1 })
            .andWhere('medical_applays.data_submit_status = :submit_status', { submit_status: 1 })
            .andWhere('asset_applays.data_submit_status = :submit_status', { submit_status: 1 })
            .andWhere('income_applays.data_submit_status = :submit_status', { submit_status: 1 })
            // .andWhere('household_info_applies.data_submit_status = :submit_status', { submit_status: 1 })
            // .andWhere('member_info_applies.data_submit_status = :submit_status', { submit_status: 1 })
            // .where(
            //     new Brackets(qb => {
            //         qb.where('general_info_applays.data_submit_status = :submit_status', { submit_status: 1 })
            //             .orWhere('medical_applays.data_submit_status = :submit_status', { submit_status: 1 })
            //             .orWhere('asset_applays.data_submit_status = :submit_status', { submit_status: 1 })
            //             .orWhere('income_applays.data_submit_status = :submit_status', { submit_status: 1 })
            //             .orWhere('household_info_applies.data_submit_status = :submit_status', { submit_status: 1 })
            //             .orWhere('member_info_applies.data_submit_status = :submit_status', { submit_status: 1 });
            //     })
            // )
            // .where('users.apply_status = 1')
            .andWhere('users.merchant_user_id = :merchant_user_id', { merchant_user_id: options.merchant_user_id });

        if (options?.hh_number) {
            query.andWhere('users.hh_number = :hh_number', { hh_number: options.hh_number });
        }

        if (options?.q) {
            query.andWhere(
                'general_infos.hh_number like :name OR general_infos.hh_head_nic_number like :name OR general_infos.beneficiary_name like :name OR general_infos.contact_number like :name',
                { name: `%${options.q}%` },
            );
        }

        const [resultList, count] = await query.getManyAndCount();
        const userDTO: UserApplayDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(category => userDTO.push(UserApplayMapper.fromEntityToDTO(category)));
        }
        return [userDTO, count];
    }

    async findById(id: number): Promise<UserApplayDTO | undefined> {
        try {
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
                .where(
                    new Brackets(qb => {
                        qb.where('general_info_applays.data_submit_status = :submit_status', { submit_status: 1 })
                            .orWhere('medical_applays.data_submit_status = :submit_status', { submit_status: 1 })
                            .orWhere('asset_applays.data_submit_status = :submit_status', { submit_status: 1 })
                            .orWhere('income_applays.data_submit_status = :submit_status', { submit_status: 1 })
                            .orWhere('household_info_applies.data_submit_status = :submit_status', { submit_status: 1 });
                        // .orWhere('member_info_applies.data_submit_status = :submit_status', { submit_status: 1 })
                        // .orWhere('education_applays.data_submit_status = :submit_status', { submit_status: 1 });
                    })
                )
                .andWhere('users.id = :id', { id });

            const result = await query.getOne();
            if (!result) {
                throw new HttpException('User is not found!', HttpStatus.NOT_FOUND);
            }

            return UserApplayMapper.fromEntityToDTO(result);
        } catch (error) {
            throw new HttpException(this.utilService.getErrorResponse(error.message, ''), error?.status || 404);
        }
    }

    async saveAll(userApplyDTO: UserRequestDTO): Promise<any> {
        try {
            return await this.entityManager.transaction(async transactionalEntityManager => {
                return await this.save(userApplyDTO, transactionalEntityManager);
            });
        } catch (error) {
            throw new HttpException(this.utilService.getErrorResponse(error.message, ''), error?.status || 404);
        }
    }

    async save(userApplyDTO: UserRequestDTO, transactionalEntityManager: EntityManager): Promise<any> {
        try {
            const entity = UserRequesMapper.fromDTOtoEntity(userApplyDTO);
            let user_id: number = 0;
            if (entity.general_info_applay && entity.general_info_applay.live_data_id) {
                if (entity.general_info_applay.id) {
                    delete entity.general_info_applay.id;
                }
                if (entity.general_info_applay.uuid) {
                    delete entity.general_info_applay.uuid;
                }

                const general_info: any = await transactionalEntityManager.findOne(GeneralInfo, {
                    where: { uuid: entity.general_info_applay.live_data_id }
                });

                if (!general_info) {
                    throw new HttpException(this.utilService.getErrorResponse('GeneralInfo not found', ''), HttpStatus.NOT_FOUND);
                }
                user_id = general_info.user_id;
                if (entity.general_info_applay.data_approval_status == 1) {
                    if (entity.general_info_applay.dob) {
                        entity.general_info_applay.dob = DateTimeConvert.setFormat(entity.general_info_applay.dob);
                    }
                    await transactionalEntityManager.save(GeneralInfo, {
                        ...general_info, // existing fields
                        ...entity.general_info_applay // updated fields
                    });
                }

                const general_info_applay = await transactionalEntityManager.findOne(GeneralInfoApplay, {
                    where: {
                        data_approval_status: 0,
                        live_data_id: entity.general_info_applay.live_data_id
                    }
                });

                if (general_info_applay && general_info_applay.live_data_id) {
                    await transactionalEntityManager.save(GeneralInfoApplay, {
                        ...general_info_applay, // existing fields
                        ...{
                            data_approval_status: entity.general_info_applay.data_approval_status,
                            comment: entity.general_info_applay.comment
                        } // updated fields
                    });
                }
            }


            if (entity.asset_applay && entity.asset_applay.live_data_id) {
                if (entity.asset_applay.id) {
                    delete entity.asset_applay.id;
                }
                if (entity.asset_applay.uuid) {
                    delete entity.asset_applay.uuid;
                }

                const asset: any = await transactionalEntityManager.findOne(Asset, {
                    where: { uuid: entity.asset_applay.live_data_id }
                });

                if (!asset) {
                    throw new HttpException(this.utilService.getErrorResponse('Asset not found', ''), HttpStatus.NOT_FOUND);
                }
                user_id = asset.user_id;
                if (entity.asset_applay.data_approval_status == 1) {
                    await transactionalEntityManager.save(Asset, {
                        ...asset, // existing fields
                        ...entity.asset_applay // updated fields
                    });
                }

                const asset_applay = await transactionalEntityManager.findOne(AssetApplay, {
                    where: {
                        data_approval_status: 0,
                        live_data_id: entity.asset_applay.live_data_id
                    }
                });

                if (asset_applay && asset_applay.live_data_id) {
                    await transactionalEntityManager.save(AssetApplay, {
                        ...asset_applay, // existing fields
                        ...{
                            data_approval_status: entity.asset_applay.data_approval_status,
                            comment: entity.asset_applay.comment
                        }  // updated fields
                    });
                }
            }

            if (entity.income_applay && entity.income_applay.live_data_id) {
                if (entity.income_applay.id) {
                    delete entity.income_applay.id;
                }

                if (entity.income_applay.uuid) {
                    delete entity.income_applay.uuid;
                }

                const income: any = await transactionalEntityManager.findOne(Income, {
                    where: { uuid: entity.income_applay.live_data_id }
                });

                if (!income) {
                    throw new HttpException(this.utilService.getErrorResponse('Income not found', ''), HttpStatus.NOT_FOUND);
                }
                user_id = income.user_id;
                if (entity.income_applay.data_approval_status == 1) {
                    await transactionalEntityManager.save(Income, {
                        ...income, // existing fields
                        ...entity.income_applay // updated fields
                    });
                }

                const income_applay = await transactionalEntityManager.findOne(IncomeApplay, {
                    where: {
                        data_approval_status: 0,
                        live_data_id: entity.income_applay.live_data_id
                    }
                });

                if (income_applay && income_applay.live_data_id) {
                    await transactionalEntityManager.save(IncomeApplay, {
                        ...income_applay, // existing fields
                        ...{
                            data_approval_status: entity.income_applay.data_approval_status,
                            comment: entity.income_applay.comment
                        }  // updated fields
                    });
                }
            }

            if (entity.medical_applay && entity.medical_applay.live_data_id) {
                if (entity.medical_applay.id) {
                    delete entity.medical_applay.id;
                }

                if (entity.medical_applay.uuid) {
                    delete entity.medical_applay.uuid;
                }

                const medical: any = await transactionalEntityManager.findOne(Medical, {
                    where: { uuid: entity.medical_applay.live_data_id }
                });

                if (!medical) {
                    throw new HttpException(this.utilService.getErrorResponse('Medical not found', ''), HttpStatus.NOT_FOUND);
                }
                user_id = medical.user_id;
                if (entity.medical_applay.data_approval_status == 1) {
                    await transactionalEntityManager.save(Medical, {
                        ...medical, // existing fields
                        ...entity.medical_applay // updated fields
                    });
                }

                const medical_applay = await transactionalEntityManager.findOne(MedicalApplay, {
                    where: {
                        data_approval_status: 0,
                        live_data_id: entity.medical_applay.live_data_id
                    }
                });

                if (medical_applay && medical_applay.live_data_id) {
                    await transactionalEntityManager.save(MedicalApplay, {
                        ...medical_applay, // existing fields
                        ...{
                            data_approval_status: entity.medical_applay.data_approval_status,
                            comment: entity.medical_applay.comment
                        } // updated fields
                    });
                }
            }

            // Handling education_applay Applay
            if (entity.education_applay && Array.isArray(entity.education_applay)) {
                for (const education of entity.education_applay) {
                    if (education.id) {
                        delete education.id;
                    }

                    if (education.uuid) {
                        delete education.uuid;
                    }

                    if (education.live_data_id) {
                        const education_data: any = await transactionalEntityManager.findOne(Education, {
                            where: { uuid: education.live_data_id }
                        });

                        if (!education_data) {
                            throw new HttpException(this.utilService.getErrorResponse('Education data not found', ''), HttpStatus.NOT_FOUND);
                        }

                        user_id = education_data.user_id;
                        if (education.data_approval_status == 1) {
                            await transactionalEntityManager.save(Education, {
                                ...education_data, // existing fields
                                ...education // updated fields
                            });
                        }
                    }

                    const education_applay = await transactionalEntityManager.findOne(EducationApplay, {
                        where: {
                            live_data_id: education.live_data_id
                        }
                    });

                    if (education_applay && education_applay.live_data_id) {
                        await transactionalEntityManager.save(EducationApplay, {
                            ...education_applay, // existing fields
                            ...{
                                data_approval_status: education.data_approval_status,
                                comment: education.comment
                            }
                        });
                    }
                }

            }

            // Handling HouseholdInfo Applay
            if (entity.household_info_apply && entity.household_info_apply.live_data_uuid) {
                if (entity.household_info_apply.id) {
                    delete entity.household_info_apply.id;
                }

                if (entity.household_info_apply.uuid) {
                    delete entity.household_info_apply.uuid;
                }

                const household_info: any = await transactionalEntityManager.findOne(HouseholdInfo, {
                    where: { uuid: entity.household_info_apply.live_data_uuid }
                });

                if (!household_info) {
                    throw new HttpException(this.utilService.getErrorResponse('HouseholdInfo not found', ''), HttpStatus.NOT_FOUND);
                }

                const household_member_info = structuredClone(entity.household_info_apply.member_info_apply);

                if (entity.household_info_apply.data_approval_status == 1) {
                    // entity.household_info.member_info = [];
                    entity.household_info_apply.member_info_apply = [];
                    await this.householdInfoRepository.save({
                        ...household_info, // existing fields
                        ...entity.household_info_apply  // updated fields
                    });
                }


                const household_info_apply = await transactionalEntityManager.findOne(HouseholdInfoApply, {
                    where: {
                        live_data_uuid: entity.household_info_apply.live_data_uuid
                    }
                });

                if (household_info_apply && household_info_apply.live_data_uuid) {
                    await transactionalEntityManager.save(HouseholdInfoApply, {
                        ...household_info_apply, // existing fields
                        ...{
                            data_approval_status: entity.household_info_apply.data_approval_status,
                            comment: entity.household_info_apply.comment
                        } // updated fields
                    });
                }

                if (Array.isArray(household_member_info)) {
                    await Promise.all(
                        household_member_info.map(async (member_info: MemberInfoApplyDTO) => {

                            if (member_info.id) {
                                delete member_info.id;
                            }

                            if (member_info.uuid) {
                                delete member_info.uuid;
                            }

                            const memberInfo: any = await this.memberInfoRepository.findOne({
                                where: { uuid: member_info.live_data_uuid }
                            });

                            if (!memberInfo) {
                                throw new HttpException(this.utilService.getErrorResponse('Member Info not found', ''), HttpStatus.NOT_FOUND);
                            }

                            if (member_info.data_approval_status == 1) {
                                await this.memberInfoRepository.save({
                                    ...memberInfo, // existing fields
                                    ...member_info // updated fields
                                });
                            }

                            const memberInfo_applay = await this.memberInfoApplyRepository.findOne({
                                where: {
                                    live_data_uuid: member_info.live_data_uuid
                                }
                            });

                            if (memberInfo_applay && memberInfo_applay.live_data_uuid) {
                                await this.memberInfoApplyRepository.save({
                                    ...memberInfo_applay, // existing fields
                                    ...{
                                        data_approval_status: member_info.data_approval_status,
                                        comment: member_info.comment
                                    } // updated fields
                                });
                            }

                            const user = await transactionalEntityManager.findOne(User, {
                                where: { member_info_uuid: memberInfo.uuid, household_info_uuid: memberInfo.household_info_uuid },
                            });
                            if (member_info.mobile_no) {
                                await this.userRepository.save({
                                    id: user?.id, // Preserve existing user ID
                                    member_info_uuid: member_info.uuid,
                                    household_info_uuid: member_info.household_info_uuid,
                                    nic_number: member_info.nic_number,
                                    hh_number: member_info.hh_number,
                                    username: member_info.mobile_no,
                                    beneficiary_name: member_info.full_name,
                                    first_name: member_info.full_name,
                                    address: member_info.address,
                                    apply_status: entity.apply_status ?? true, // Update apply_status
                                });
                            }

                            return member_info;
                        })
                    );
                }
            }

            if (user_id) {
                const user: any = await transactionalEntityManager.findOne(User, {
                    where: { id: user_id }
                });
                await transactionalEntityManager.save(User, {
                    ...{ id: user.id }, // existing fields
                    ...{ apply_status: entity.apply_status ?? true } // updated fields
                });
            }

            // return await this.findById(user_id);
            return true;
        } catch (error) {
            throw new HttpException(this.utilService.getErrorResponse(error.message, ''), error.status);
        }
    }

    async mapperWbb(data: any): Promise<any> {
        try {
            const entity = UserWbbMapper.fromSCItoWdb(data, integrationMapping);
            if (data?.items) {
                entity.items = data.items.map((item: any) => UserWbbMapper.fromSCItoWdb(item, integrationMappingItem));
            }
            return entity;
        } catch (error) {
            throw new HttpException(this.utilService.getErrorResponse(error.message, ''), error.status);
        }
    }
}
