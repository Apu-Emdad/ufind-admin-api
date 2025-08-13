import { JwtService } from '@nestjs/jwt';
import { Injectable } from '@nestjs/common';


@Injectable()
export class JWTService {
    constructor(private jwtService: JwtService) {}

    async verifyJWTToken(token: string) {
        const secret = 'bzBUdzvIZbzMqYfr5LcAhu/ykly5ygL0KA9XBalgV18yuJJAKjZi3h5yvTQTnl84';
        return this.jwtService.verify(token, { secret });
    }

    async generateJWTToken(credential: any) {
        const secret = 'bzBUdzvIZbzMqYfr5LcAhu/ykly5ygL0KA9XBalgV18yuJJAKjZi3h5yvTQTnl84';
        return this.jwtService.sign(credential, { secret, expiresIn: '24h' });
    }

    async decodedJWTToken(credential: string) {
        return this.jwtService.decode(credential?.replace('Bearer ', ''));
    }
}
