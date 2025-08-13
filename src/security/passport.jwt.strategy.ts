import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy, VerifiedCallback } from 'passport-jwt';


import { AdminPayload } from './payload.interface';

import { AuthService } from '../app/auth/auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly authService: AuthService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: 'bzBUdzvIZbzMqYfr5LcAhu/ykly5ygL0KA9XBalgV18yuJJAKjZi3h5yvTQTnl84',
        });
    }

    async validate(payload: AdminPayload, done: VerifiedCallback): Promise<any> {
        const user = await this.authService.validateAdmin(payload);
        if (!user) {
            return done(new UnauthorizedException({ message: 'user does not exist' }), false);
        }

        return done(null, user);
    }
}
