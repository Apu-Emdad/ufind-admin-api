import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class IncomeDTO {
  @ApiProperty({ description: 'uuid' })
  @IsString()
  uuid?: string;

  @ApiProperty({ description: 'General information UUID' })
  @IsOptional()
  @IsString()
  general_info_uuid?: string;

  @ApiProperty({ description: 'Updater UUID' })
  @IsOptional()
  @IsString()
  updater_uuid?: string;

  @ApiProperty({ description: 'UI creation timestamp' })
  @IsOptional()
  @IsString()
  ui_created_at?: string;

  @ApiProperty({ description: 'UI update timestamp' })
  @IsOptional()
  @IsString()
  ui_updated_at?: string;

  @ApiProperty({ description: 'Professional level of the individual' })
  @IsOptional()
  @IsString()
  professional_level?: string;

  @ApiProperty({ description: 'Nature of the job' })
  @IsOptional()
  @IsString()
  nature_of_job?: string;

  @ApiProperty({ description: 'Department of the job' })
  @IsOptional()
  @IsString()
  department_of_job?: string;

  @ApiProperty({ description: 'Other details about the job department' })
  @IsOptional()
  @IsString()
  department_of_job_others?: string;

  @ApiProperty({ description: 'Indicates if welfare assistance is received', example: 0 })
  @IsOptional()
  received_walfare_assistance?: number;

  @ApiProperty({ description: 'Type of welfare assistance received' })
  @IsOptional()
  @IsString()
  walfare_type?: string;

  @ApiProperty({ description: 'Indicates if the individual is a Samurdhi beneficiary' })
  @IsOptional()
  @IsString()
  samurdhi_beneficiary?: string;

  @ApiProperty({ description: 'Type of Samurdhi beneficiary' })
  @IsOptional()
  @IsString()
  samurdhi_beneficiary_type?: string;

  @ApiProperty({ description: 'Value of Samurdhi benefits' })
  @IsOptional()
  @IsString()
  samurdhi_benefit_value?: string;

  @ApiProperty({ description: 'Samurdhi bank account number' })
  @IsOptional()
  @IsString()
  samurdhi_bank_account_no?: string;

  @ApiProperty({ description: 'Information about the Samurdhi center' })
  @IsOptional()
  @IsString()
  samurdhi_center_information?: string;

  @ApiProperty({ description: 'Monthly family expenses', example: 10000 })
  @IsOptional()
  family_monthly_expenses?: number;

  @ApiProperty({ description: 'Category of expenses' })
  @IsOptional()
  @IsString()
  expenses_category?: string;

  @ApiProperty({ description: 'Monthly family income', example: 20000 })
  @IsOptional()
  family_monthly_income?: number;

  @ApiProperty({ description: 'Income category' })
  @IsOptional()
  @IsString()
  income_category?: string;

  @ApiProperty({ description: 'Income by individual category' })
  @IsOptional()
  @IsString()
  income_individual_by_category?: string;

  @ApiProperty({ description: 'Indicates if electricity is available', example: 0 })
  @IsOptional()
  has_electricity?: number;

  @ApiProperty({ description: 'Electricity unit consumed', example: 150.5 })
  @IsOptional()
  electricity_unit?: number;

  @ApiProperty({ description: 'Electricity account number' })
  @IsOptional()
  @IsString()
  electricity_account_number?: string;

  @ApiProperty({ description: 'Indicates loss of livelihood', example: 0 })
  @IsOptional()
  loss_of_livelihood?: number;

  @ApiProperty({ description: 'Type of livelihood loss' })
  @IsOptional()
  loss_of_livelihood_type?: number;

  @ApiProperty({ description: 'Type of required fuel' })
  @IsOptional()
  required_fuel_type?: number;

  @ApiProperty({ description: 'Monthly fuel consumption', example: 50 })
  @IsOptional()
  monthly_fuel_amount?: number;

  @ApiProperty({ description: 'Type of cooking fuel' })
  @IsOptional()
  @IsString()
  cooking_fuel_type?: string;

  @ApiProperty({ description: 'Household number' })
  @IsOptional()
  @IsString()
  hh_number?: string;

  @ApiProperty({ description: 'Beneficiary UUID' })
  @IsOptional()
  @IsString()
  beneficiary_uuid?: string;

  @ApiProperty({ description: 'Data submission status', example: 0 })
  @IsOptional()
  data_submit_status?: number;

  @ApiProperty({ example: 1, description: 'data_approval_status' })
  data_approval_status?: number;

  @ApiProperty({ description: 'comment' })
  @IsString()
  @IsOptional()
  comment?: string;

  user_id?: number;

  merchant_user_id?: number;
}
