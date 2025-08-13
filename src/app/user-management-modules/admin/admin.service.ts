import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, FindOneOptions } from 'typeorm';

import { bcryptedPassword, transformPassword } from '../../../security';

import { AdminDTO } from './dto/admin.dto';

import { AdminRepository } from './repository/admin.repository';

import { AdminMapper } from './mapper/admin.mapper';

import { Admin } from '../../../entity/admin.entity';


@Injectable()
export class AdminService {
    constructor(@InjectRepository(Admin) private adminRepository: AdminRepository) { }

    async findById(id: number): Promise<AdminDTO | undefined> {
        const result = await this.adminRepository.findOne({ where: { id } });
        return AdminMapper.fromEntityToDTO(result);
    }

    async findAdminWithCompaniesById(id: number): Promise<any | undefined> {
        return await this.adminRepository
            .createQueryBuilder('admin')
            // .leftJoinAndSelect('admin.user_companies', 'user_companies')
            // .leftJoinAndSelect('user_companies.company', 'company')
            // .leftJoinAndSelect('user_companies.role', 'role')
            // .leftJoinAndSelect('user_companies.employee', 'employee')
            // .leftJoinAndSelect('employee.employee_designations', 'employee_designations')
            // .leftJoinAndSelect('employee_designations.designation', 'designation')
            .select([
                'admin',
                // 'user_companies.is_owner',
                // 'user_companies.company',
                // 'user_companies.role',
                // 'user_companies.is_active',
            ])
            // .addSelect([
            //     'company',
            //     'role.id',
            //     'role.name',
            //     'employee',
            //     'employee_designations',
            //     'designation',
            //     'employee.branch_id',
            // ])
            .where('admin.id=:id', { id })
            .getOne();
    }

    async findByFields(options: FindOneOptions<AdminDTO>): Promise<AdminDTO | undefined> {
        const result = await this.adminRepository.findOne(options);
        return AdminMapper.fromEntityToDTO(result);
    }

    async find(options: any): Promise<AdminDTO | undefined> {
        try {
            const result = await this.adminRepository.findOne(options);
            if (!result) {
                throw new HttpException('admin user is not found!', HttpStatus.NOT_FOUND);
            }
            return AdminMapper.fromEntityToDTO(result);
        } catch (error) {
            throw error;
        }
    }

    async findByEmail(email: string): Promise<AdminDTO | undefined> {
        const result = await this.adminRepository
            .createQueryBuilder('users')
            .where('users.email = :email', { email })
            .getOne();
        return AdminMapper.fromEntityToDTO(result);
    }

    async findAll(): Promise<any | undefined> {
        return await this.adminRepository
            .createQueryBuilder('admin')
            .leftJoinAndSelect('admin.user_companies', 'user_companies')
            .leftJoinAndSelect('user_companies.company', 'company')
            .leftJoinAndSelect('user_companies.role', 'role')
            .select(['admin', 'user_companies.is_owner', 'user_companies.company', 'user_companies.role'])
            .addSelect(['company', 'role.id', 'role.name'])
            .getMany();
    }

    async findAndCount(options: FindManyOptions<AdminDTO>): Promise<[AdminDTO[], number]> {
        const resultList = await this.adminRepository.findAndCount(options);
        const usersDTO: AdminDTO[] = [];
        if (resultList && resultList[0]) {
            resultList[0].forEach(admin => usersDTO.push(AdminMapper.fromEntityToDTO(admin)));
            resultList[0] = usersDTO;
        }
        return resultList;
    }

    async save(userDTO: AdminDTO, creator?: number, updatePassword = false): Promise<AdminDTO | undefined> {
        try {
            const admin = AdminMapper.fromDTOtoEntity(userDTO);
            if (updatePassword) {
                await transformPassword(admin);
            }
            if (creator) {
                if (!admin.created_by) {
                    admin.created_by = creator;
                }
                admin.updated_by = creator;
            }
            if (admin.password) {
                admin.password = await bcryptedPassword(admin.password);
            }
            const result = await this.adminRepository.save(admin);
            return AdminMapper.fromEntityToDTO(result);
        } catch (error) {
            throw new HttpException(error?.message || 'An error occurred while saving the admin', HttpStatus.BAD_REQUEST);
        }
    }

    async update(userDTO: AdminDTO, updater?: number): Promise<AdminDTO | undefined> {
        try {
            return await this.save(userDTO, updater);
        } catch (error) {
            throw error;
        }
    }

    async delete(userId: number): Promise<AdminDTO | undefined> {
        try {
            const entityFind = await this.findById(userId);
            if (!entityFind) {
                throw new HttpException('Admin user is not found!', HttpStatus.NOT_FOUND);
            }
            await this.adminRepository.delete(userId);
            const afterDeletedEntity = await this.findById(userId);
            if (afterDeletedEntity) {
                throw new HttpException('Admin user cannot be deleted!', HttpStatus.FOUND);
            }
            return entityFind;
        } catch (error) {
            throw error;
        }
    }
}
