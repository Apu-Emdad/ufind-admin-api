import { IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { BaseDTO } from '../../../../shared/base/base.dto';


export class AssetDTO extends BaseDTO {
  @ApiProperty({ description: 'Unique identifier for the asset', required: false })
  @IsOptional()
  @IsUUID()
  uuid?: string;

  @ApiProperty({ description: 'Household number', required: false })
  @IsOptional()
  @IsString()
  hh_number?: string;

  @ApiProperty({ description: 'General information UUID', required: false })
  @IsOptional()
  @IsString()
  general_info_uuid?: string;

  @ApiProperty({ description: 'Updater UUID', required: false })
  @IsOptional()
  @IsString()
  updater_uuid?: string;

  @ApiProperty({ description: 'Indicator for land ownership', required: false })
  @IsOptional()
  have_land?: number;

  @ApiProperty({ description: 'Amount of land owned', required: false })
  @IsOptional()
  @IsString()
  amount_of_land?: string;

  @ApiProperty({ description: 'Total cultivable land', required: false })
  @IsOptional()
  total_cultivable_land?: number;

  @ApiProperty({ description: 'Crops grown on the land', required: false })
  @IsOptional()
  @IsString()
  crops_grown_land?: string;

  @ApiProperty({ description: 'Indicator for cultivable paddy land ownership', required: false })
  @IsOptional()
  have_cultivable_paddy_land?: number;

  @ApiProperty({ description: 'Total cultivable paddy land', required: false })
  @IsOptional()
  total_cultivable_paddy_land?: number;

  @ApiProperty({ description: 'Indicator for vehicle ownership', required: false })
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

  @ApiProperty({ description: 'Indicator for economic machinery ownership', required: false })
  @IsOptional()
  have_economic_machinery?: number;

  @ApiProperty({ description: 'Type of machinery owned', required: false })
  @IsOptional()
  @IsString()
  machinery_type?: string;

  @ApiProperty({ description: 'Quantity of machinery owned', required: false })
  @IsOptional()
  @IsString()
  quantity_of_machinery_type?: string;

  @ApiProperty({ description: 'Indicator for animal husbandry/livestock', required: false })
  @IsOptional()
  have_animal_husbandry_livestock?: number;

  @ApiProperty({ description: 'Type of livestock owned', required: false })
  @IsOptional()
  @IsString()
  animal_husbandry_livestock_type?: string;

  @ApiProperty({ description: 'Quantity of livestock owned', required: false })
  @IsOptional()
  @IsString()
  animal_husbandry_type_number?: string;

  @ApiProperty({ description: 'Type of house', required: false })
  @IsOptional()
  @IsString()
  house_type?: string;

  @ApiProperty({ description: 'House floor type', required: false })
  @IsOptional()
  @IsString()
  house_floor_type?: string;

  @ApiProperty({ description: 'Type of roof used in the house', required: false })
  @IsOptional()
  @IsString()
  house_roof_type?: string;

  @ApiProperty({ description: 'Type of wall used in the house', required: false })
  @IsOptional()
  @IsString()
  house_wall_type?: string;

  @ApiProperty({ description: 'Floor area of the house', required: false })
  @IsOptional()
  @IsString()
  house_floor_area?: string;

  @ApiProperty({ description: 'Whether the house has secure doors', required: false })
  @IsOptional()
  has_secure_door?: number;

  @ApiProperty({ description: 'Whether the house has secure doors and windows', required: false })
  @IsOptional()
  has_secure_door_windows?: number;

  @ApiProperty({ description: 'Nature of the residence', required: false })
  @IsOptional()
  @IsString()
  residential_nature?: string;

  @ApiProperty({ description: 'Ownership type of the residence', required: false })
  @IsOptional()
  @IsString()
  residential_ownership?: string;

  @ApiProperty({ description: 'Whether the household owns another house', required: false })
  @IsOptional()
  has_other_house?: number;

  @ApiProperty({ description: 'Source of light for the residence', required: false })
  @IsOptional()
  @IsString()
  light_source?: string;

  @ApiProperty({ description: 'Source of drinking water', required: false })
  @IsOptional()
  @IsString()
  drinking_water_source?: string;

  @ApiProperty({ description: 'Sanitation facilities available', required: false })
  @IsOptional()
  @IsString()
  sanitation_facilities?: string;

  @ApiProperty({ description: 'Type of toilet available', required: false })
  @IsOptional()
  @IsString()
  toilet_type?: string;

  @ApiProperty({ description: 'Whether affected by natural disasters', required: false })
  @IsOptional()
  natural_disasters_affected?: string;

  @ApiProperty({ description: 'Bank account details', required: false })
  @IsOptional()
  @IsString()
  bank_account?: string;

  @ApiProperty({ description: 'Title of the bank account', required: false })
  @IsOptional()
  @IsString()
  bank_title?: string;

  @ApiProperty({ description: 'Bank branch', required: false })
  @IsOptional()
  @IsString()
  bank_branch?: string;

  @ApiProperty({ description: 'Name of the bank', required: false })
  @IsOptional()
  @IsString()
  bank_name?: string;

  @ApiProperty({ description: 'Nominee for the bank account', required: false })
  @IsOptional()
  @IsString()
  bank_account_nominee?: string;

  @ApiProperty({ description: 'Ownership information', required: false })
  @IsOptional()
  @IsString()
  ownership?: string;

  @ApiProperty({ type: 'float', description: 'Latitude of the location', required: false })
  @IsOptional()
  latitude?: number;

  @ApiProperty({ type: 'float', description: 'Longitude of the location', required: false })
  @IsOptional()
  longitude?: number;

  @ApiProperty({ description: 'Front view photo of the house', required: false })
  @IsOptional()
  @IsString()
  photo_of_house_front?: string;

  @ApiProperty({ description: 'Filename of the front photo', required: false })
  @IsOptional()
  @IsString()
  front_photo_file_name?: string;

  @ApiProperty({ description: 'File type of the front photo', required: false })
  @IsOptional()
  @IsString()
  front_photo_file_type?: string;

  @ApiProperty({ description: 'Date of the front photo file', required: false })
  @IsOptional()
  @IsString()
  front_photo_file_date?: string;

  @ApiProperty({ description: 'Back view photo of the house', required: false })
  @IsOptional()
  @IsString()
  photo_of_house_back?: string;

  @ApiProperty({ description: 'Filename of the back photo', required: false })
  @IsOptional()
  @IsString()
  back_photo_file_name?: string;

  @ApiProperty({ description: 'File type of the back photo', required: false })
  @IsOptional()
  @IsString()
  back_photo_file_type?: string;

  @ApiProperty({ description: 'Date of the back photo file', required: false })
  @IsOptional()
  @IsString()
  back_photo_file_date?: string;

  @ApiProperty({ description: 'Left view photo of the house', required: false })
  @IsOptional()
  @IsString()
  photo_of_house_left?: string;

  @ApiProperty({ description: 'Filename of the left photo', required: false })
  @IsOptional()
  @IsString()
  left_photo_file_name?: string;

  @ApiProperty({ description: 'File type of the left photo', required: false })
  @IsOptional()
  @IsString()
  left_photo_file_type?: string;

  @ApiProperty({ description: 'Date of the left photo file', required: false })
  @IsOptional()
  @IsString()
  left_photo_file_date?: string;

  @ApiProperty({ description: 'Right view photo of the house', required: false })
  @IsOptional()
  @IsString()
  photo_of_house_right?: string;

  @ApiProperty({ description: 'Filename of the right photo', required: false })
  @IsOptional()
  @IsString()
  right_photo_file_name?: string;

  @ApiProperty({ description: 'File type of the right photo', required: false })
  @IsOptional()
  @IsString()
  right_photo_file_type?: string;

  @ApiProperty({ description: 'Date of the right photo file', required: false })
  @IsOptional()
  @IsString()
  right_photo_file_date?: string;

  @ApiProperty({ description: 'image floor', required: false })
  @IsOptional()
  @IsString()
  image_floor?: string;

  @ApiProperty({ description: 'Filename of the image floor', required: false })
  @IsOptional()
  @IsString()
  image_floor_name?: string;

  @ApiProperty({ description: 'File type of the image floor', required: false })
  @IsOptional()
  @IsString()
  image_floor_type?: string;

  @ApiProperty({ description: 'Date of the image floor file', required: false })
  @IsOptional()
  @IsString()
  image_floor_date?: string;

  @ApiProperty({ description: 'house roof img', required: false })
  @IsOptional()
  @IsString()
  house_roof_img?: string;

  @ApiProperty({ description: 'Filename of the  house roof img', required: false })
  @IsOptional()
  @IsString()
  house_roof_img_name?: string;

  @ApiProperty({ description: 'File type of the house roof img', required: false })
  @IsOptional()
  @IsString()
  house_roof_img_type?: string;

  @ApiProperty({ description: 'Date of the house roof img file', required: false })
  @IsOptional()
  @IsString()
  house_roof_img_date?: string;

  @ApiProperty({ description: 'Beneficiary UUID', required: false })
  @IsOptional()
  @IsUUID()
  beneficiary_uuid?: string;

  @IsOptional()
  user_id?: number;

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

  @ApiProperty({ description: 'account_type' })
  @IsString()
  @IsOptional()
  account_type?: string;

  @ApiProperty({ description: 'account_holder' })
  @IsString()
  @IsOptional()
  account_holder?: string;

  @ApiProperty({ description: 'machinary owned img', required: false })
  @IsOptional()
  @IsString()
  machinary_owned?: string;

  @ApiProperty({ description: 'Filename of the machinary owned img', required: false })
  @IsOptional()
  @IsString()
  machinary_owned_name?: string;

  @ApiProperty({ description: 'File type of the machinary owned img', required: false })
  @IsOptional()
  @IsString()
  machinary_owned_type?: string;
  
  @ApiProperty({ description: 'Date of the machinary owned img file', required: false })
  @IsOptional()
  @IsString()
  machinary_owned_date?: string;
}
