import { Request as ExpressRequest } from 'express';

import { AdminDTO } from 'src/app/user-management-modules/admin/dto/admin.dto';


export interface Request extends ExpressRequest {
    user?: AdminDTO;
}
