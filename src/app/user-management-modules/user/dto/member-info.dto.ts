import { IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { BaseDTO } from '../../../../shared/base/base.dto';

export class MemberInfoDTO extends BaseDTO {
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

  @ApiProperty({ description: 'UUID of the household information', required: false })
  @IsOptional()
  household_info_uuid?: string;

  @ApiProperty({ description: 'Date of data collection (YYYY-MM-DD)', required: false })
  @IsOptional()
  data_collection_date?: string;

  @ApiProperty({ description: 'Date of data modification (YYYY-MM-DD)', required: false })
  @IsOptional()
  data_modification_date?: string;

  @ApiProperty({ description: 'Date of data verification (YYYY-MM-DD)', required: false })
  @IsOptional()
  data_verification_date?: string;

  @ApiProperty({ description: 'Indicates if the person is the household head (1 for Yes, 0 for No)', required: false })
  @IsOptional()
  is_hh_head?: number;

  @ApiProperty({ description: 'Family role identifier', required: false })
  @IsOptional()
  family_role?: number;

  @ApiProperty({ description: 'National ID card number', required: false })
  @IsOptional()
  nic_number?: string;

  @ApiProperty({ description: 'Full name of the household member', required: false })
  @IsOptional()
  full_name?: string;

  @ApiProperty({ description: 'Mobile phone number', required: false })
  @IsOptional()
  mobile_no?: string;

  @ApiProperty({ description: 'Gender (1 for Male, 2 for Female, etc.)', required: false })
  @IsOptional()
  gender?: number;

  @ApiProperty({ description: 'Date of birth (YYYY-MM-DD)', required: false })
  @IsOptional()
  dob?: string;

  @ApiProperty({ description: 'Residential address', required: false })
  @IsOptional()
  address?: string;

  @ApiProperty({ description: 'Relationship to household head', required: false })
  @IsOptional()
  relationship?: string;

  @ApiProperty({ description: 'Marital status identifier', required: false })
  @IsOptional()
  marital_status?: number;

  @ApiProperty({ description: 'Occupation identifier', required: false })
  @IsOptional()
  occupation?: number;

  @ApiProperty({ description: 'Serial number of the household member', required: false })
  @IsOptional()
  serial_no?: string;

  @ApiProperty({ description: "URL of the member's image", required: false })
  @IsOptional()
  member_img_url?: string;

  @ApiProperty({ description: "File name of the member's image", required: false })
  @IsOptional()
  member_file_name?: string;

  @ApiProperty({ description: "File type of the member's image", required: false })
  @IsOptional()
  member_file_type?: string;

  @ApiProperty({ description: "Date of the member's file upload (YYYY-MM-DD)", required: false })
  @IsOptional()
  member_file_date?: string;

  @ApiProperty({ description: 'URL of the front side of NIC image', required: false })
  @IsOptional()
  nic_front_img_url?: string;

  @ApiProperty({ description: 'File name of the front side of NIC image', required: false })
  @IsOptional()
  nic_front_file_name?: string;

  @ApiProperty({ description: 'File type of the front side of NIC image', required: false })
  @IsOptional()
  nic_front_file_type?: string;

  @ApiProperty({ description: 'Date of the front side of NIC image upload (YYYY-MM-DD)', required: false })
  @IsOptional()
  nic_front_file_date?: string;

  @ApiProperty({ description: 'URL of the back side of NIC image', required: false })
  @IsOptional()
  nic_back_img_url?: string;

  @ApiProperty({ description: 'File name of the back side of NIC image', required: false })
  @IsOptional()
  nic_back_file_name?: string;

  @ApiProperty({ description: 'File type of the back side of NIC image', required: false })
  @IsOptional()
  nic_back_file_type?: string;

  @ApiProperty({ description: 'Date of the back side of NIC image upload (YYYY-MM-DD)', required: false })
  @IsOptional()
  nic_back_file_date?: string;

  @ApiProperty({ description: 'Current education level identifier', required: false })
  @IsOptional()
  current_education?: number;

  @ApiProperty({ description: 'Highest education level achieved identifier', required: false })
  @IsOptional()
  higher_education?: number;

  @ApiProperty({ description: 'Vocational education level identifier', required: false })
  @IsOptional()
  vocational_education?: number;

  @ApiProperty({ description: 'URL of the education-related image', required: false })
  @IsOptional()
  education_img_url?: string;

  @ApiProperty({ description: 'Name of the uploaded education file', required: false })
  @IsOptional()
  education_file_name?: string;

  @ApiProperty({ description: 'Type of the uploaded education file', required: false })
  @IsOptional()
  education_file_type?: string;

  @ApiProperty({ description: 'Date of the uploaded education file', required: false })
  @IsOptional()
  education_file_date?: string;

  @ApiProperty({ description: 'Professional level of the individual', required: false })
  @IsOptional()
  professional_level?: string;

  @ApiProperty({ description: 'Nature of the job the individual is involved in', required: false })
  @IsOptional()
  nature_of_job?: string;

  @ApiProperty({ description: 'Department of the job', required: false })
  @IsOptional()
  department_of_job?: string;

  @ApiProperty({ description: 'Other department of the job (if not listed)', required: false })
  @IsOptional()
  department_of_job_others?: string;

  @ApiProperty({ description: 'Indicates whether the individual received welfare assistance (1 for Yes, 0 for No)', required: false })
  @IsOptional()
  received_walfare_assistance?: number;

  @ApiProperty({ description: 'Type of welfare assistance received', required: false })
  @IsOptional()
  walfare_type?: string;

  @ApiProperty({ description: 'Bank account number of the individual', required: false })
  @IsOptional()
  bank_account_number?: string;

  @ApiProperty({ description: 'Title of the bank account', required: false })
  @IsOptional()
  bank_account_title?: string;

  @ApiProperty({ description: 'Branch name where the bank account is held', required: false })
  @IsOptional()
  branch_name?: string;

  @ApiProperty({ description: 'Name of the bank', required: false })
  @IsOptional()
  bank_name?: string;

  @ApiProperty({ description: 'Nominee for the bank account', required: false })
  @IsOptional()
  bank_account_nominee?: string;

  @ApiProperty({ description: 'Ownership details of the bank account', required: false })
  @IsOptional()
  ownership?: string;

  @ApiProperty({ description: 'Type of the bank account (e.g., Savings, Current)', required: false })
  @IsOptional()
  account_type?: string;

  @ApiProperty({ description: 'Account number mentioned in the passbook', required: false })
  @IsOptional()
  account_number_passbook?: string;

  @ApiProperty({ description: 'Description of difficulties faced', required: false })
  @IsOptional()
  difficulties?: string;

  @ApiProperty({ description: 'Extent of the difficulty faced', required: false })
  @IsOptional()
  extent_difficulty?: string;

  @ApiProperty({ description: 'Indicates if the member has a disability (1 for Yes, 0 for No)', required: false })
  @IsOptional()
  member_disability?: number;

  @ApiProperty({ description: 'Details of the disability', required: false })
  @IsOptional()
  disability?: string;

  @ApiProperty({ description: 'Indicates if the member has a chronic illness (1 for Yes, 0 for No)', required: false })
  @IsOptional()
  chronic_illness?: number;

  @ApiProperty({ description: 'Details of the chronic disease', required: false })
  @IsOptional()
  chronic_disease?: string;

  @ApiProperty({ description: 'Indicates if the member has kidney disease (1 for Yes, 0 for No)', required: false })
  @IsOptional()
  kidney_disease?: number;

  @ApiProperty({ description: 'Name of the hospital where treatment is being received', required: false })
  @IsOptional()
  treatment_hospital_name?: string;

  @ApiProperty({ description: 'Indicates if the member is on dialysis (1 for Yes, 0 for No)', required: false })
  @IsOptional()
  dialysis?: number;

  @ApiProperty({ description: 'URL of the uploaded medical records image', required: false })
  @IsOptional()
  medical_records_img_url?: string;

  @ApiProperty({ description: 'File name of the uploaded medical records', required: false })
  @IsOptional()
  medical_records_file_name?: string;

  @ApiProperty({ description: 'File type of the uploaded medical records', required: false })
  @IsOptional()
  medical_records_file_type?: string;

  @ApiProperty({ description: 'Date of the medical records file', required: false })
  @IsOptional()
  medical_records_file_date?: string;

  @ApiProperty({ description: 'URL of the uploaded dialysis report image', required: false })
  @IsOptional()
  dialysis_report_img_url?: string;

  @ApiProperty({ description: 'File name of the uploaded dialysis report', required: false })
  @IsOptional()
  dialysis_report_file_name?: string;

  @ApiProperty({ description: 'File type of the uploaded dialysis report', required: false })
  @IsOptional()
  dialysis_report_file_type?: string;

  @ApiProperty({ description: 'Date of the dialysis report file', required: false })
  @IsOptional()
  dialysis_report_file_date?: string;
}
