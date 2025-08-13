import { ConfigService } from '@nestjs/config';
import { Injectable, HttpException, HttpStatus, Logger, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { FindManyOptions, getRepository } from 'typeorm';
// import dayjs from 'dayjs';
import * as bcrypt from 'bcryptjs';
// import { v4 as uuidv4 } from 'uuid';


// import { REGISTER_RESPONSE } from './../shared/constant/response-message';

// import { RoleType } from './../security/role-type';

// import { AdminDTO } from './dto/admin.dto';
// import { AdminLoginDTO } from '../service/dto/admin-login.dto';
import { AdminDTO } from '../user-management-modules/admin/dto/admin.dto';
import { AdminLoginDTO } from './dto/admin-login.dto';
import { RefreshTokenDTO } from './dto/refresh-token.dto';


import { AdminPayload } from '../../security/payload.interface';

import { AdminService } from '../user-management-modules/admin/admin.service';
import { RoleService } from '../user-management-modules/role/role.service';
import { LOGIN_RESPONSE, LOGIN_RESPONSE_CODE } from '../../shared/constant/response-message';

import { AdminRepository } from '../user-management-modules/admin/repository/admin.repository';
import { Admin } from '../../entity/admin.entity';
import { JWTService } from './jwt.service';


// import { LOGIN_RESPONSE, LOGIN_RESPONSE_CODE, USER_RESPONSE } from '../shared/constant/response-message';


@Injectable()
export class AuthService {
    logger = new Logger('AuthService');
    accessTokenExpiryTime = this.config.get('JWT_ACCESS_TOKEN_EXPIRY_TIME');
    refreshTokenExpiryTime = this.config.get('JWT_REFRESH_TOKEN_EXPIRY_TIME');

    constructor(
        @InjectRepository(Admin) private userRepository: AdminRepository,
        private readonly jwtService: JwtService,
        private readonly jwt: JWTService,
        private adminService: AdminService,
        private roleService: RoleService,
        private config: ConfigService,
    ) { }


    async login(userLogin: AdminLoginDTO): Promise<any> {
        const loginAdminNameOrEmail = userLogin.username;
        const loginPassword = userLogin.password;
        let existingAdmin: AdminDTO;

        if (loginAdminNameOrEmail.includes('@')) {
            existingAdmin = await this.adminService.findByFields({ where: { email: loginAdminNameOrEmail } });
        } else {
            existingAdmin = await this.adminService.findByFields({ where: { username: loginAdminNameOrEmail } });
        }
        if (!existingAdmin) {
            throw new NotFoundException('Admin not found!');
        }

        const admin = await this.findAdminWithAuthById(existingAdmin.id);

        const validPassword = !!existingAdmin && (await bcrypt.compare(loginPassword, admin.password));

        const payload: AdminPayload = {
            user_id: admin.id,
            user_name: admin.username,
            email: admin.email,
            role_id: admin.role_id,
        };

        if (!validPassword) {
            return { code: LOGIN_RESPONSE_CODE.PASSWORD_EXPIRY_CODE, message: LOGIN_RESPONSE.INVALID_CREDENTIAL_ERROR };
        }

        const access_token = this.jwtService.sign(payload, { expiresIn: this.accessTokenExpiryTime });
        const refresh_token = this.jwtService.sign(payload, { expiresIn: this.refreshTokenExpiryTime });
        const { exp }: any = await this.jwt.decodedJWTToken(access_token);

        /* eslint-disable */
        return {
            admin: payload,
            expires_in: exp,
            token: access_token,
            refresh_token: refresh_token,
        };
    }

    /* eslint-enable */
    async validateAdmin(payload: AdminPayload): Promise<AdminDTO | undefined> {
        return await this.findAdminWithAuthById(payload.user_id);
    }

    async findAdminWithAuthById(userId: number): Promise<AdminDTO | undefined> {
        const userDTO: AdminDTO = await this.adminService.findAdminWithCompaniesById(userId);
        return userDTO;
    }

    async getAccount(userId: number): Promise<AdminDTO | undefined> {
        const userDTO: AdminDTO = await this.findAdminWithAuthById(userId);
        if (!userDTO) {
            return;
        }
        return userDTO;
    }

    async getAccounts(): Promise<AdminDTO | undefined> {
        const userDTO = await this.adminService.findAll();
        if (!userDTO) {
            return;
        }
        return userDTO;
    }

    async getRole(roleId: number): Promise<any | undefined> {
        const role = await this.roleService.findById(roleId);
        if (role && !role.menus) {
            return [];
        }
        return JSON.parse(role.menus);
    }

    async generateAuthToken(refreshToken: RefreshTokenDTO) {
        const { user_id } = refreshToken;
        const admin = await this.findAdminWithAuthById(user_id);

        const payload: AdminPayload = {
            user_id: admin.id,
            user_name: admin.username,
            email: admin.email,
            role_id: 1
        };

        const newRefreshToken = this.jwtService.sign(payload, { expiresIn: this.refreshTokenExpiryTime });

        await this.userRepository.save({ ...admin, refresh_token: newRefreshToken });

        const access_token = this.jwtService.sign(payload, { expiresIn: this.accessTokenExpiryTime });
        const { exp }: any = await this.jwt.decodedJWTToken(access_token);

        return {
            expires_in: exp,
            token: access_token,
            refresh_token: newRefreshToken,
        };
    }

    async changePassword(userLogin: AdminDTO, currentClearTextPassword: string, newPassword: string): Promise<AdminDTO> {
        const existingAdmin: AdminDTO = await this.adminService.findByFields({ where: { username: userLogin.username } });
        if (!existingAdmin) {
            throw new HttpException('Invalid login name!', HttpStatus.BAD_REQUEST);
        }

        if (!(await bcrypt.compare(currentClearTextPassword, existingAdmin.password))) {
            throw new HttpException('Invalid password!', HttpStatus.BAD_REQUEST);
        }
        existingAdmin.password = newPassword;
        return await this.adminService.save(existingAdmin, userLogin.id, true);
    }

    async resetPassword(existingAdmin: AdminDTO, newPassword: string): Promise<any> {
        let passwordExists: boolean;

        if (existingAdmin) {
            const userPasswordRepository = getRepository('user_passwords');
            const options = {
                where: { user_id: existingAdmin.id },
            };
            const userExistingPasswords: any[] = await userPasswordRepository.find(options);

            for (let index = 0; index < userExistingPasswords?.length; index++) {
                passwordExists = await bcrypt.compare(newPassword, userExistingPasswords[index].password);
                if (passwordExists) {
                    break;
                }
            }

            if (passwordExists) {
                throw new ForbiddenException({
                    code: 200,
                    message: 'LOGIN_RESPONSE.OLD_PASSWORD_ALERT',
                });
            }

            existingAdmin.password = newPassword;
            existingAdmin.password_reset_at = Date.now();
            return await this.adminService.save(existingAdmin, existingAdmin.id, true);
        }
        throw new ForbiddenException({ message: 'USER_RESPONSE.READ.NOT_FOUND' });
    }

    async forgotPassword(email: string) {
        const admin = await this.adminService.findByEmail(email);

        if (!admin) {
            throw new ForbiddenException('Admin not found!');
        }

        const secret = 'bzBUdzvIZbzMqYfr5LcAhu/ykly5ygL0KA9XBalgV18yuJJAKjZi3h5yvTQTnl84' + admin.password;

        const payload = {
            email: admin.email,
            id: admin.id,
        };

        const password_recovery_token = this.jwtService.sign(payload, { secret, expiresIn: '15min' });

        // const link = `${process.env.CLIENT_URL}/forgot-password/reset/${admin.id}/${password_recovery_token}`;

        // await this.mailService.sendForgotPasswordOneTimeEmail(admin, link);

        return { password_recovery_token };
    }

    async passwordRecoveryTokenVerify(id: number, token: string): Promise<any> {
        const admin = await this.adminService.findById(id);

        if (!admin) {
            throw new ForbiddenException('Admin not found!');
        }

        const secret = 'bzBUdzvIZbzMqYfr5LcAhu/ykly5ygL0KA9XBalgV18yuJJAKjZi3h5yvTQTnl84' + admin.password;

        const payload = this.jwtService.verify(token, { secret });

        return payload;
    }

    async getAllAdmins(options: FindManyOptions<AdminDTO>) {
        return await this.adminService.findAndCount(options);
    }
}
