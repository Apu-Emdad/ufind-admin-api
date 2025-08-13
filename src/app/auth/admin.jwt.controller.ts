import { Response } from 'express';
import { Body, Controller, Logger, Post, Res, UseInterceptors, ForbiddenException, Version } from '@nestjs/common';
import { ApiTags, ApiResponse, ApiOperation } from '@nestjs/swagger';


import { LoggingInterceptor } from '../../client/interceptors/logging.interceptor';

import { UtilService } from '../../shared/util.service';

import { AUTH_TOKEN_RENEWED, LOGIN_RESPONSE } from '../../shared/constant/response-message';

import { AuthService } from './auth.service';

import { AdminLoginDTO } from './dto/admin-login.dto';
import { RefreshTokenDTO } from './dto/refresh-token.dto';
import { ResponseDTO } from 'src/shared/dto/response.dto';
import { JWTService } from './jwt.service';

@Controller('/')
@UseInterceptors(LoggingInterceptor)
@ApiTags('Admin Admin Login')
export class AdminJWTController {
    logger = new Logger('AdminJWTController');

    constructor(
        private readonly authService: AuthService,
        private readonly utilService: UtilService,
        private readonly jwtService: JWTService,
    ) { }

    @Post('login')
    @Version('1')
    @ApiOperation({ summary: 'Authorization api retrieving token' })
    @ApiResponse({
        status: 201,
        description: 'Authorized',
    })
    async authorize(@Body() user: AdminLoginDTO, @Res() res: Response): Promise<any> {
        try {
            const jwt = await this.authService.login(user);
            if (jwt && jwt.token && jwt.refresh_token) {
                res.setHeader('Authorization', 'Bearer ' + jwt.token);
                return res.json(this.utilService.getSuccessResponse(jwt, LOGIN_RESPONSE.SUCCESS, 'USER.SUCCESS'));
            } else {
                const errorResponse = {
                    code: jwt.code,
                    message: jwt.message,
                    translate_code: 'USER.NOT_LOGIN',
                };
                throw new ForbiddenException(errorResponse);
            }
        } catch (error) {
            const errorResponse = {
                data: { code: error.response?.code, token: error.response?.token },
                message: error.message,
                translate_code: 'USER.NOT_LOGIN',
            };
            throw new ForbiddenException(errorResponse);
        }
    }

    @Post('refresh-token')
    @Version('1')
    @ApiResponse({
        status: 201,
    })
    async generateAuthToken(@Body() refreshToken: RefreshTokenDTO): Promise<ResponseDTO> {
        try {
            const decoded: any = await this.jwtService.decodedJWTToken(refreshToken.refresh_token);
            refreshToken.user_id = decoded.user_id;

            const response = await this.authService.generateAuthToken(refreshToken);
            if (response) {
                return this.utilService.getSuccessResponse(response, AUTH_TOKEN_RENEWED.SUCCESS, '');
            } else {
                return this.utilService.getSuccessResponse(response, AUTH_TOKEN_RENEWED.ERROR, '');
            }
        } catch (error) {
            throw new ForbiddenException(this.utilService.getErrorResponse(error.message, ''));
        }
    }
}
