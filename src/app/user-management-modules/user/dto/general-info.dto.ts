import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GeneralInfoDTO {

  @ApiProperty({ description: 'UUID' })
  @IsString()
  @IsOptional()
  uuid?: string;

  @ApiProperty({ description: 'Geo Province ID' })
  @IsOptional()
  geo_province_id?: number;

  @ApiProperty({ description: 'Geo District ID' })
  @IsOptional()
  geo_district_id?: number;

  @ApiProperty({ description: 'Geo DS Division ID' })
  @IsOptional()
  geo_ds_division_id?: number;

  @ApiProperty({ description: 'Geo Grama ID' })
  @IsOptional()
  geo_grama_id?: number;

  @ApiProperty({ description: 'Household Number' })
  @IsString()
  @IsOptional()
  hh_number?: string;

  @ApiProperty({ description: 'Updater UUID' })
  @IsString()
  @IsOptional()
  updater_uuid?: string;

  @ApiProperty({ description: 'Data Approval Status', default: 0 })
  @IsOptional()
  data_approval_status?: number;

  @ApiProperty({ description: 'Data Submit Status', default: 0 })
  @IsOptional()
  data_submit_status?: number;

  @ApiProperty({ description: 'Live Data ID' })
  @IsString()
  @IsOptional()
  live_data_id?: string;

  @ApiProperty({ description: 'UI Created At' })
  @IsString()
  @IsOptional()
  ui_created_at?: string;

  @ApiProperty({ description: 'UI Updated At' })
  @IsString()
  @IsOptional()
  ui_updated_at?: string;

  @ApiProperty({ description: 'Total Household Count' })
  @IsString()
  @IsOptional()
  total_hh_count?: string;

  @ApiProperty({ description: 'Is Household Head', default: 0 })
  @IsOptional()
  is_hh_head?: number;

  @ApiProperty({ description: 'Family Role' })
  @IsString()
  @IsOptional()
  family_role?: string;

  @ApiProperty({ description: 'QR Code' })
  @IsString()
  @IsOptional()
  qr_code?: string;

  @ApiProperty({ description: 'Family Members Count' })
  @IsString()
  @IsOptional()
  family_members_count?: string;

  @ApiProperty({ description: 'Family Data Collected' })
  @IsString()
  @IsOptional()
  family_data_collected?: string;

  @ApiProperty({ description: 'Member Serial Number' })
  @IsString()
  @IsOptional()
  member_serial_no?: string;

  @ApiProperty({ description: 'Relationship' })
  @IsString()
  @IsOptional()
  relationship?: string;

  // @ApiProperty({ description: 'Full Name' })
  // @IsString()
  // @IsOptional()
  // full_name?: string;

  // @ApiProperty({ description: 'Gender' })
  // @IsString()
  // @IsOptional()
  // gender?: string;

  @ApiProperty({ description: 'Marital Status' })
  @IsString()
  @IsOptional()
  marital_status?: string;

  @ApiProperty({ description: 'DOB', example: '25/12/1980' })
  @IsString()
  @IsOptional()
  dob?: Date;

  // @ApiProperty({ description: 'Mobile Number' })
  // @IsString()
  // @IsOptional()
  // mobile_no?: string;

  // @ApiProperty({ description: 'ID Card Number' })
  // @IsString()
  // @IsOptional()
  // id_card_no?: string;

  @ApiProperty({ description: 'Family with Parents Info' })
  @IsString()
  @IsOptional()
  family_with_parents_info?: string;

  @ApiProperty({ description: 'Member Image URL' })
  @IsString()
  @IsOptional()
  member_img_url?: string;

  @ApiProperty({ description: 'Member File Name' })
  @IsString()
  @IsOptional()
  member_file_name?: string;

  @ApiProperty({ description: 'Member File Type' })
  @IsString()
  @IsOptional()
  member_file_type?: string;

  @ApiProperty({ description: 'Member File Date' })
  @IsString()
  @IsOptional()
  member_file_date?: string;

  @ApiProperty({ description: 'ID Front Image URL' })
  @IsString()
  @IsOptional()
  id_front_img_url?: string;

  @ApiProperty({ description: 'ID Front File Name' })
  @IsString()
  @IsOptional()
  id_front_file_name?: string;

  @ApiProperty({ description: 'ID Front File Type' })
  @IsString()
  @IsOptional()
  id_front_file_type?: string;

  @ApiProperty({ description: 'ID Front File Date' })
  @IsString()
  @IsOptional()
  id_front_file_date?: string;

  @ApiProperty({ description: 'ID Back Image URL' })
  @IsString()
  @IsOptional()
  id_back_img_url?: string;

  @ApiProperty({ description: 'ID Back File Name' })
  @IsString()
  @IsOptional()
  id_back_file_name?: string;

  @ApiProperty({ description: 'ID Back File Type' })
  @IsString()
  @IsOptional()
  id_back_file_type?: string;

  @ApiProperty({ description: 'ID Back File Date' })
  @IsString()
  @IsOptional()
  id_back_file_date?: string;

  @ApiProperty({ description: 'Household Head Name' })
  @IsString()
  @IsOptional()
  hh_head_name?: string;

  @ApiProperty({ description: 'Household Head Gender' })
  @IsString()
  @IsOptional()
  hh_head_gender?: string;

  @ApiProperty({ description: 'Household Head NIC Number' })
  @IsString()
  @IsOptional()
  hh_head_nic_number?: string;

  @ApiProperty({ description: 'Beneficiary Name' })
  @IsString()
  @IsOptional()
  beneficiary_name?: string;

  @ApiProperty({ description: 'Contact Number' })
  @IsString()
  @IsOptional()
  contact_number?: string;

  @ApiProperty({ description: 'Beneficiary Gender' })
  @IsString()
  @IsOptional()
  beneficiary_gender?: string;

  @ApiProperty({ description: 'Beneficiary ID' })
  @IsOptional()
  beneficiary_id?: number;

  @ApiProperty({ description: 'Beneficiary Other ID' })
  @IsOptional()
  beneficiary_other_id?: number;

  @ApiProperty({ description: 'Beneficiary NIC Number' })
  @IsString()
  @IsOptional()
  beneficiary_nic_number?: string;

  // @ApiProperty({ description: 'User ID' })
  // @IsNumber()
  // @IsOptional()
  // user_id?: number;

  @ApiProperty({ description: 'Beneficiary UUID' })
  @IsString()
  @IsOptional()
  beneficiary_uuid?: string;

  @ApiProperty({ description: 'comment' })
  @IsString()
  @IsOptional()
  comment?: string;

  // @ApiProperty({ description: 'Merchant User ID' })
  // @IsNumber()
  // @IsOptional()
  // merchant_user_id?: number;




  
  // @ApiProperty({ description: 'uuid' })
  // @IsString()
  // uuid?: string;

  // @ApiProperty({ example: 1, description: 'geo_province_id' })
  // @IsNumber()
  // geo_province_id?: number;

  // @ApiProperty({ example: 1, description: 'geo_district_id' })
  // @IsNumber()
  // geo_district_id?: number;

  // @ApiProperty({ example: 1, description: 'geo_ds_division_id' })
  // @IsNumber()
  // geo_ds_division_id?: number;

  // @ApiProperty({ example: 1, description: 'geo_grama_id' })
  // @IsNumber()
  // geo_grama_id?: number;

  // @ApiProperty({ example: 1, description: 'hh_number' })
  // @IsNumber()
  // hh_number?: string;

  // @ApiProperty({ example: 0, description: 'is_hh_head' })
  // @IsNumber()
  // is_hh_head?: number;

  // @ApiProperty({ example: 'hh_head_name', description: 'hh_head_name' })
  // @IsString()
  // hh_head_name?: string;

  // @ApiProperty({ example: 'Male', description: 'hh_head_gender' })
  // @IsString()
  // hh_head_gender?: string;

  // @ApiProperty({ example: 1, description: 'hh_head_nic_number' })
  // @IsNumber()
  // hh_head_nic_number?: string;

  // @ApiProperty({ example: 'beneficiary_name', description: 'beneficiary_name' })
  // @IsString()
  // beneficiary_name?: string;

  // @ApiProperty({ example: '01623994651', description: 'contact_number' })
  // @IsString()
  // contact_number?: string;

  // @ApiProperty({ example: 'family_role', description: 'family_role' })
  // @IsString()
  // family_role?: string;

  // @ApiProperty({ example: 'Male', description: 'beneficiary_gender' })
  // @IsString()
  // beneficiary_gender?: string;

  // @ApiProperty({ example: 1, description: 'beneficiary_id' })
  // @IsNumber()
  // beneficiary_id?: number;

  // @ApiProperty({ example: 1, description: 'beneficiary_nic_number' })
  // @IsNumber()
  // beneficiary_nic_number?: string;



  // @ApiProperty({ example: 'beneficiary_nic_file_front', description: 'beneficiary_nic_file_front' })
  // @IsString()
  // beneficiary_nic_file_front?: string;

  // @ApiProperty({ example: 'beneficiary_nic_url_front', description: 'beneficiary_nic_url_front' })
  // @IsString()
  // beneficiary_nic_url_front?: string;

  // @ApiProperty({ example: 'beneficiary_nic_file_back', description: 'beneficiary_nic_file_back' })
  // @IsString()
  // beneficiary_nic_file_back?: string;

  // @ApiProperty({ example: 'beneficiary_nic_url_back', description: 'beneficiary_nic_url_back' })
  // @IsString()
  // beneficiary_nic_url_back?: string;

  // @ApiProperty({ example: 1, description: 'beneficiary_other_id' })
  // @IsNumber()
  // beneficiary_other_id?: number;

  // @ApiProperty({ example: 1, description: 'female_adult_member' })
  // @IsNumber()
  // female_adult_member?: number;

  // @ApiProperty({ example: 1, description: 'male_adult_member' })
  // @IsNumber()
  // male_adult_member?: number;

  // @ApiProperty({ example: 1, description: 'infant' })
  // @IsNumber()
  // infant?: number;

  // @ApiProperty({ example: 1, description: 'toddler' })
  // @IsNumber()
  // toddler?: number;

  // @ApiProperty({ example: 1, description: 'female_elderly_member' })
  // @IsNumber()
  // female_elderly_member?: number;

  // @ApiProperty({ example: 1, description: 'male_elderly_member' })
  // @IsNumber()
  // male_elderly_member?: number;

  // @ApiProperty({ example: 1, description: 'school_age_childern_girls' })
  // @IsNumber()
  // school_age_childern_girls?: number;

  // @ApiProperty({ example: 1, description: 'school_age_childern_boys' })
  // @IsNumber()
  // school_age_childern_boys?: number;

  // @ApiProperty({ example: 'edu_status_hh_member', description: 'edu_status_hh_member' })
  // @IsString()
  // edu_status_hh_member?: string;

  // @ApiProperty({ example: 'ssn_beneficiariy', description: 'ssn_beneficiariy' })
  // @IsString()
  // ssn_beneficiariy?: string;

  // @ApiProperty({ example: 'samurdhi', description: 'samurdhi' })
  // @IsString()
  // samurdhi?: string;

  // @ApiProperty({ example: 1, description: 'food' })
  // @IsNumber()
  // food?: number;

  // @ApiProperty({ example: 1, description: 'non_food' })
  // @IsNumber()
  // non_food?: number;

  // @ApiProperty({ example: 1, description: 'shelter' })
  // @IsNumber()
  // shelter?: number;

  // @ApiProperty({ example: 1, description: 'water' })
  // @IsNumber()
  // water?: number;

  // @ApiProperty({ example: 1, description: 'health' })
  // @IsNumber()
  // health?: number;

  // @ApiProperty({ example: 1, description: 'other_needs' })
  // @IsNumber()
  // other_needs?: number;

  // @ApiProperty({ example: 1, description: 'less_expensive_foods' })
  // @IsNumber()
  // less_expensive_foods?: number;

  // @ApiProperty({ example: 1, description: 'borrow_food' })
  // @IsNumber()
  // borrow_food?: number;

  // @ApiProperty({ example: 1, description: 'limit_portion_size' })
  // @IsNumber()
  // limit_portion_size?: number;

  // @ApiProperty({ example: 1, description: 'restrict_consumption_by_adults' })
  // @IsNumber()
  // restrict_consumption_by_adults?: number;

  // @ApiProperty({ example: 1, description: 'reduce_meals' })
  // @IsNumber()
  // reduce_meals?: number;

  // @ApiProperty({ example: 1, description: 'reduce_csi_score' })
  // @IsNumber()
  // reduce_csi_score?: number;

  @IsOptional()
  user_id?: number;

  @IsOptional()
  merchant_user_id?: number;

  // @ApiProperty({ example: 'disabilities_for_hh_breadwinners', description: 'disabilities_for_hh_breadwinners' })
  // @IsString()
  // disabilities_for_hh_breadwinners?: string;

  // @ApiProperty({ example: 'disabilities_for_breadwinners', description: 'disabilities_for_breadwinners' })
  // @IsString()
  // disabilities_for_breadwinners?: string;

  // @ApiProperty({ example: 'disabilities_for_hh', description: 'disabilities_for_hh' })
  // @IsString()
  // disabilities_for_hh?: string;

  // @ApiProperty({ example: 'energy_used_for_cooking', description: 'energy_used_for_cooking' })
  // @IsString()
  // energy_used_for_cooking?: string;

  // @ApiProperty({ example: 'follow_strategies_to_cover_household_expenditure', description: 'follow_strategies_to_cover_household_expenditure' })
  // @IsString()
  // follow_strategies_to_cover_household_expenditure?: string;

  // @ApiProperty({ example: 'sold_hh_assets', description: 'sold_hh_assets' })
  // @IsString()
  // sold_hh_assets?: string;

  // @ApiProperty({ example: 'current_source_of_food', description: 'current_source_of_food' })
  // @IsString()
  // current_source_of_food?: string;

  // @ApiProperty({ example: '2020-01-15', description: 'dob' })
  // @IsString()
  // dob?: string;

  // @ApiProperty({ example: 'current_source_of_food', description: 'current_source_of_food' })
  // @IsString()
  // address?: string;

  // @ApiProperty({ example: 'current_source_of_food', description: 'current_source_of_food' })
  // @IsString()
  // image_url?: string;

  // @ApiProperty({ example: 'higher_education', description: 'higher_education' })
  // @IsString()
  // higher_education?: string;

  // @ApiProperty({ example: 'file_type', description: 'file_type' })
  // @IsString()
  // file_type?: string;

  // @ApiProperty({ example: 'file_name', description: 'file_name' })
  // @IsString()
  // file_name?: string;

  // @ApiProperty({ example: 'edu_img_url', description: 'edu_img_url' })
  // @IsString()
  // edu_img_url?: string;

  // @ApiProperty({ example: 'total_hh_count', description: 'total_hh_count' })
  // @IsString()
  // total_hh_count?: string;

  // @ApiProperty({ example: 'file_date', description: 'file_date' })
  // @IsString()
  // file_date?: string;

  // @ApiProperty({ example: 1, description: 'data_approval_status' })
  // @IsNumber()
  // data_approval_status?: number;
}
