import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { UserDTO } from './dto/user.dto';

import { UserRepository } from './repository/user.repository';

import { UserMapper } from './mapper/user.mapper';

import { User } from '../../../entity/user.entity';
import { bcryptedPassword, transformPassword } from '../../../security';

@Injectable()
export class UserService {
    logger = new Logger(UserService.name);

    constructor(@InjectRepository(User) private userRepository: UserRepository) { }

    async findAndCount(options: any): Promise<[UserDTO[], number]> {
        // const [resultList, count] = await this.userRepository.findAndCount(options);
        const query = this.userRepository.createQueryBuilder('users')
            .leftJoinAndSelect('users.general_info', 'general_infos')
            .leftJoinAndSelect('users.medical', 'medicales')
            .leftJoinAndSelect('users.asset', 'assets')
            .leftJoinAndSelect('users.income', 'incomes')
            .select([
                'users.id',
                'users.beneficiary_name',
                'users.nic_number',
                'users.merchant_user_id',
                'users.verification_status',
                'general_infos',
                'medicales',
                'assets',
                'incomes'
            ])
            .skip(options.skip)
            .take(options.take)
            .orderBy('users.id', 'DESC');

        if (options?.q) {
            query.andWhere(
                'general_infos.hh_number like :name OR general_infos.hh_head_nic_number like :name OR general_infos.beneficiary_name like :name OR general_infos.contact_number like :name',
                { name: `%${options.q}%` },
            );
        }

        const [resultList, count] = await query.getManyAndCount();
        const userDTO: UserDTO[] = [];
        if (resultList && resultList[0]) {
            resultList.forEach(category => userDTO.push(UserMapper.fromEntityToDTO(category)));
        }
        return [userDTO, count];
    }

    async findById(id: number): Promise<UserDTO | undefined> {
        const result = await this.userRepository.findOne({
            select: ['id', 'first_name', 'last_name', 'merchant_user_id', 'verification_status'],
            relations: [
                'merchant_user',
                'merchant_user.province',
                'merchant_user.district',
                'merchant_user.ds_division',
                'merchant_user.grama',
                'general_info',
                'medical',
                'asset',
                'income'
            ],
            where: { id }
        });
        return UserMapper.fromEntityToDTO(result);
    }

    async save(userDTO: UserDTO, creator?: number, updatePassword = false): Promise<UserDTO | undefined> {
        try {
            const entity = UserMapper.fromDTOtoEntity(userDTO);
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
            const result = await this.userRepository.save(userDTO);
            return this.findById(result.id);
        } catch (error) {
            throw new HttpException('Duplicate entry', HttpStatus.BAD_REQUEST);
        }
    }

    async update(userDTO: UserDTO, id: number, updater?: number): Promise<UserDTO | undefined> {
        const entity = UserMapper.fromDTOtoEntity(userDTO);
        if (updater) {
            entity.updated_by = updater;
        }
        entity.id = id;
        if (entity.password) {
            entity.password = await bcryptedPassword(entity.password);
        }
        const result = await this.save(entity);

        const user = UserMapper.fromEntityToDTO(result);
        return user;
    }

    async deleteById(id: number): Promise<UserDTO | undefined> {
        const entityFind = await this.findById(id);
        if (!entityFind) {
            throw new HttpException('User is not found!', HttpStatus.NOT_FOUND);
        }
        await this.userRepository.delete(id);

        const afterDeletedEntity = await this.findById(id);
        if (afterDeletedEntity) {
            throw new HttpException('User cannot be deleted!', HttpStatus.FOUND);
        }
        return entityFind;
    }
}
