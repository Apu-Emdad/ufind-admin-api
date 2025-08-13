import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

// import { AuthService } from 'src/app/auth/auth.service';
import { RoleService } from '../../app/user-management-modules/role/role.service';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(
        private readonly authService: RoleService,
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const req: any = context.switchToHttp().getRequest();
        const { route }: { route: any } = context.switchToHttp().getRequest();

        return await this.authService.checkAuthorization({ authorization: req.headers.authorization, route })

    }
}
