import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { MerchantUserDTO } from './dto/merchant-user.dto';

import { MerchantUserRepository } from './repository/merchant-user.repository';

import { MerchantUserMapper } from './mapper/merchant-user.mapper';

import { MerchantUser } from '../../../entity/merchant-user.entity';
import { bcryptedPassword, transformPassword } from '../../../security';



@Injectable()
export class MerchantUserService {
    logger = new Logger(MerchantUserService.name);

    constructor(@InjectRepository(MerchantUser) private merchantUserRepository: MerchantUserRepository) { }

    async findAndCount(options: any): Promise<[MerchantUserDTO[], number]> {
        const resultList = await this.merchantUserRepository
            .createQueryBuilder('merchant_users')
            .select('merchant_users.*')
            .leftJoin('merchant_users.merchant_user', 'users' , 'users.merchant_user_id = merchant_users.id AND users.apply_status = 1')
            .addSelect('COUNT(users.id)', 'user_apply_count')
            .skip(options.skip)
            .take(options.take)
            .groupBy('merchant_users.id')
            .getRawMany();

        const total = await this.merchantUserRepository
            .createQueryBuilder('merchant_users')
            .select('COUNT(merchant_users.id)', 'total')
            .getRawOne();

        const count = total ? parseInt(total.total, 10) : 0

        const merchantUserDTO: MerchantUserDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(user => {
                if (user.user_apply_count) {
                    user.user_apply_count = parseInt(user.user_apply_count)
                }
                return merchantUserDTO.push(MerchantUserMapper.fromEntityToDTO(user))
            });
        }
        return [merchantUserDTO, count];
    }

    async findById(id: number): Promise<MerchantUserDTO | undefined> {
        const result = await this.merchantUserRepository.findOne({ where: { id } });
        return MerchantUserMapper.fromEntityToDTO(result);
    }

    async save(merchantUserDTO: MerchantUserDTO, creator?: number, updatePassword = false): Promise<MerchantUserDTO | undefined> {
        const entity = MerchantUserMapper.fromDTOtoEntity(merchantUserDTO);
        if (updatePassword) {
            await transformPassword(entity);
        }
        if (creator) {
            if (!entity.created_by) {
                entity.created_by = creator;
            }
            entity.updated_by = creator;
        }

        if (entity.password) {
            entity.password = await bcryptedPassword(entity.password);
        }
        const result = await this.merchantUserRepository.save(entity);

        return MerchantUserMapper.fromEntityToDTO(result);
    }

    async update(roleDTO: any, id: number, updater?: number): Promise<MerchantUserDTO | undefined> {
        const entity = MerchantUserMapper.fromDTOtoEntity(roleDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        entity.id = id;
        if (entity.password) {
            entity.password = await bcryptedPassword(entity.password);
        }
        const result = await this.save(entity);
        const role = MerchantUserMapper.fromEntityToDTO(result);
        return role;
    }

    async deleteById(id: number): Promise<MerchantUserDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('MerchantUser is not found!', HttpStatus.NOT_FOUND);
        }
        await this.merchantUserRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('MerchantUser cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }

}
