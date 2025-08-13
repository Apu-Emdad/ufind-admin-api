import { IsOptional } from "class-validator";

/**
 * A DTO base object.
 */
export class BaseDTO {
    @IsOptional()
    id?: number;

    @IsOptional()
    created_at?: Date;

    @IsOptional()
    updated_at?: Date;

    @IsOptional()
    created_by?: number;

    @IsOptional()
    updated_by?: number;
}
