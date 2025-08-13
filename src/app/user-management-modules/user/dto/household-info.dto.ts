import { IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { BaseDTO } from '../../../../shared/base/base.dto';
import { MemberInfoDTO } from './member-info.dto';


export class HouseholdInfoDTO extends BaseDTO {
  @ApiProperty({ description: 'Unique identifier for the asset', required: false })
  @IsOptional()
  @IsUUID()
  uuid?: string;

  @ApiProperty({ description: 'Household number', required: false })
  @IsOptional()
  @IsString()
  hh_number?: string;

  @ApiProperty({ description: 'Updater UUID', required: false })
  @IsOptional()
  @IsString()
  updater_uuid?: string;

  @IsOptional()
  user_id?: number;

  @ApiProperty({ description: 'Beneficiary UUID', required: false })
  @IsOptional()
  @IsUUID()
  beneficiary_uuid?: string;

  @IsOptional()
  merchant_user_id?: number;

  @ApiProperty({ example: 1, description: 'Data approval status' })
  @IsOptional()
  data_approval_status?: number;

  @ApiProperty({ example: 1, description: 'Data submission status' })
  @IsOptional()
  data_submit_status?: number;

  @ApiProperty({ example: '2024-01-01', description: 'UI creation date' })
  @IsOptional()
  ui_created_at?: string;

  @ApiProperty({ example: '2024-01-02', description: 'UI update date' })
  @IsOptional()
  ui_updated_at?: string;

  @ApiProperty({ description: 'comment' })
  @IsString()
  @IsOptional()
  comment?: string;

  @ApiProperty({ description: 'address' })
  @IsString()
  @IsOptional()
  address?: string;

  @ApiProperty({ description: 'Date when the data was collected', required: false })
  @IsString()
  @IsOptional()
  data_collection_date?: string;

  @ApiProperty({ description: 'Date when the data was last modified', required: false })
  @IsString()
  @IsOptional()
  data_modification_date?: string;

  @ApiProperty({ description: 'Date when the data was verified', required: true })
  @IsString()
  data_verification_date: string;

  @ApiProperty({ description: 'Geo province ID', required: false })
  @IsOptional()
  geo_province_id?: number;

  @ApiProperty({ description: 'Geo district ID', required: false })
  @IsOptional()
  geo_district_id?: number;

  @ApiProperty({ description: 'Geo divisional secretariat ID', required: false })
  @IsOptional()
  geo_ds_division_id?: number;

  @ApiProperty({ description: 'Geo grama niladhari division ID', required: false })
  @IsOptional()
  geo_grama_id?: number;

  @ApiProperty({ description: 'QR code associated with the entity', required: false })
  @IsString()
  @IsOptional()
  qr_code?: string;

  @ApiProperty({ description: 'Definition or description of the entity', required: false })
  @IsString()
  @IsOptional()
  definition?: string;

  @ApiProperty({ description: 'Indicates whether the family has more than one member', required: false })
  @IsOptional()
  more_than_one_family?: number;

  @ApiProperty({ description: 'Indicates if the family has submitted an application', required: false })
  @IsOptional()
  family_submitted_application?: number;

  @ApiProperty({ description: 'Indicates if the family data was collected', required: false })
  @IsOptional()
  family_data_collected?: number;

  @ApiProperty({ description: 'Count of family members', required: false })
  @IsOptional()
  family_members_count?: number;

  @ApiProperty({ description: 'Indicates if the family has parent information', required: false })
  @IsOptional()
  family_with_parents_info?: number;

  @ApiProperty({ description: 'Household serial number', required: false })
  @IsString()
  @IsOptional()
  hh_serial_no?: string;

  @ApiProperty({ description: 'Indicates if the family is a Samurdhi beneficiary', required: false })
  @IsOptional()
  samurdhi_beneficiary?: number;

  @ApiProperty({ description: 'Type of Samurdhi beneficiary', required: false })
  @IsOptional()
  samurdhi_beneficiary_type?: number;

  @ApiProperty({ description: 'Value of Samurdhi benefits', required: false })
  @IsOptional()
  samurdhi_benefit_value?: number;

  @ApiProperty({ description: 'Samurdhi bank account number', required: false })
  @IsOptional()
  samurdhi_bank_account_no?: number;

  @ApiProperty({ description: 'Samurdhi center information', required: false })
  @IsOptional()
  samurdhi_center_information?: number;

  @ApiProperty({ description: 'Samurdhi zone ID', required: false })
  @IsOptional()
  samurdhi_zone?: string;

  @ApiProperty({ description: 'Samurdhi benefit amount', required: false })
  @IsOptional()
  samurdhi_amount?: number;

  @ApiProperty({ description: 'Indicates if the entity owns land (1 = Yes, 0 = No)', required: false })
  @IsOptional()
  have_land?: number;

  @ApiProperty({ description: 'Amount of land owned (in units)', required: false })
  @IsOptional()
  @IsString()
  amount_of_land?: string;

  @ApiProperty({ description: 'Total cultivable land area', required: false })
  @IsOptional()
  total_cultivable_land?: number;

  @ApiProperty({ description: 'Type of crops grown on the land', required: false })
  @IsOptional()
  @IsString()
  crops_grown_land?: string;

  @ApiProperty({ description: 'Indicates if the entity owns cultivable paddy land (1 = Yes, 0 = No)', required: false })
  @IsOptional()
  have_cultivable_paddy_land?: number;

  @ApiProperty({ description: 'Total cultivable paddy land area', required: false })
  @IsOptional()
  total_cultivable_paddy_land?: number;

  @ApiProperty({ description: 'Indicates if the entity owns vehicles (1 = Yes, 0 = No)', required: false })
  @IsOptional()
  have_owns_vehicles?: number;

  @ApiProperty({ description: 'Type of vehicles owned', required: false })
  @IsOptional()
  @IsString()
  vehicles_type?: string;

  @ApiProperty({ description: 'Number of vehicles owned', required: false })
  @IsOptional()
  @IsString()
  number_of_vehicles?: string;

  @ApiProperty({ description: 'Indicates if the entity owns economic machinery (1 = Yes, 0 = No)', required: false })
  @IsOptional()
  have_economic_machinery?: number;

  @ApiProperty({ description: 'Type of machinery owned', required: false })
  @IsOptional()
  @IsString()
  machinery_type?: string;

  @ApiProperty({ description: 'Quantity of machinery of each type', required: false })
  @IsOptional()
  @IsString()
  quantity_of_machinery_type?: string;

  @ApiProperty({ description: 'Indicates if the entity has livestock for animal husbandry (1 = Yes, 0 = No)', required: false })
  @IsOptional()
  have_animal_husbandry_livestock?: number;

  @ApiProperty({ description: 'Type of livestock in animal husbandry', required: false })
  @IsOptional()
  @IsString()
  animal_husbandry_livestock_type?: string;

  @ApiProperty({ description: 'Number of animals in animal husbandry', required: false })
  @IsOptional()
  @IsString()
  animal_husbandry_type_number?: string;

  @ApiProperty({ description: 'The family\'s monthly expenses', required: false })
  @IsOptional()
  family_monthly_expenses: string;

  @ApiProperty({ description: 'The category of the family\'s expenses', required: false })
  @IsOptional()
  @IsString()
  expenses_category: string;

  @ApiProperty({ description: 'The family\'s monthly income', required: false })
  @IsOptional()
  family_monthly_income: string;

  @ApiProperty({ description: 'The category of the family\'s income', required: false })
  @IsOptional()
  @IsString()
  income_category: string;

  @ApiProperty({ description: 'The family\'s monthly fuel amount type', required: false })
  @IsOptional()
  @IsString()
  monthly_fuel_amount_type: string;

  @ApiProperty({ description: 'The individual income within each category', required: false })
  @IsOptional()
  @IsString()
  income_individual_by_category: string;

  @ApiProperty({ description: 'Indicates if the family has electricity (1 for yes, 0 for no)', required: false })
  @IsOptional()
  has_electricity: number;

  @ApiProperty({ description: 'The amount of electricity used in the household', required: false })
  @IsOptional()
  electricity_unit: number;

  @ApiProperty({ description: 'The electricity account number', required: false })
  @IsOptional()
  @IsString()
  electricity_account_number: string;

  @ApiProperty({ description: 'The type of fuel required for the household', required: false })
  @IsOptional()
  required_fuel_type: string;

  @ApiProperty({ description: 'The monthly amount of fuel used', required: false })
  @IsOptional()
  monthly_fuel_amount: string;

  @ApiProperty({ description: 'The type of cooking fuel used', required: false })
  @IsOptional()
  @IsString()
  cooking_fuel_type: string;

  @ApiProperty({ description: 'The type of cooking fuel type amount', required: false })
  @IsOptional()
  @IsString()
  cooking_fuel_type_amount: string;

  @ApiProperty({ description: 'Indicates if the household has been affected by natural disasters (1 for yes, 0 for no)', required: false })
  @IsOptional()
  natural_disasters_affected: string;

  @ApiProperty({ description: 'The loss of income over the last 6 months', required: false })
  @IsOptional()
  lost_income_6_month: number;

  @ApiProperty({ description: 'The total income lost due to various reasons', required: false })
  @IsOptional()
  income_lost: string;

  @ApiProperty({ description: 'Indicates if the family lost their livelihood (1 for yes, 0 for no)', required: false })
  @IsOptional()
  loss_of_livelihood: number;

  @ApiProperty({ description: 'The type of livelihood lost', required: false })
  @IsOptional()
  @IsString()
  loss_of_livelihood_type: string;

  @ApiProperty({ description: 'The latitude of the household', required: false })
  @IsOptional()
  latitude: number;

  @ApiProperty({ description: 'The longitude of the household', required: false })
  @IsOptional()
  longitude: number;


  @ApiProperty({
    required: false,
    type: MemberInfoDTO,
    isArray: true
  })
  member_info?: MemberInfoDTO[];
}
