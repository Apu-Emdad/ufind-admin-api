import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class MedicalDTO {

  @ApiProperty({ description: 'General information UUID', example: 'abc123-general-info' })
  @IsString()
  @IsOptional()
  general_info_uuid?: string;

  @ApiProperty({ example: 1, description: 'data_approval_status' })
  data_approval_status?: number;

  @ApiProperty({ description: 'Data submission status (0: Not Submitted, 1: Submitted)', example: 0 })
  @IsOptional()
  data_submit_status?: number;

  @ApiProperty({ description: 'Live data ID', example: 'live123' })
  @IsString()
  @IsOptional()
  live_data_id?: string;

  @ApiProperty({ description: 'Updater UUID', example: 'updater-uuid-123' })
  @IsString()
  @IsOptional()
  updater_uuid?: string;

  @ApiProperty({ description: 'UI Created Timestamp', example: '2024-12-01T12:00:00Z' })
  @IsString()
  @IsOptional()
  ui_created_at?: string;

  @ApiProperty({ description: 'UI Updated Timestamp', example: '2024-12-01T15:00:00Z' })
  @IsString()
  @IsOptional()
  ui_updated_at?: string;

  @ApiProperty({ description: 'List of difficulties faced', example: 'Difficulty in mobility, chronic pain' })
  @IsString()
  @IsOptional()
  difficulties?: string;

  @ApiProperty({ description: 'Indicates if the member has a disability (1: Yes, 0: No)', example: 1 })
  @IsOptional()
  member_disability?: number;

  @ApiProperty({ description: 'Details about disabilities', example: 'Visual impairment, hearing loss' })
  @IsString()
  @IsOptional()
  disability?: string;

  @ApiProperty({ description: 'Medical records (image path)', example: '/uploads/records/medical.jpg' })
  @IsString()
  @IsOptional()
  medical_records_img?: string;

  @ApiProperty({ example: 'medical_records_file_name', description: 'medical_records_file_name' })
  @IsString()
  medical_records_file_name?: string;

  @ApiProperty({ example: 'medical_records_file_type', description: 'medical_records_file_type' })
  @IsString()
  medical_records_file_type?: string;

  @ApiProperty({ example: 'medical_records_file_date', description: 'medical_records_file_date' })
  @IsString()
  medical_records_file_date?: string;

  @ApiProperty({ description: 'Indicates if the member has chronic illness (1: Yes, 0: No)', example: 1 })
  @IsOptional()
  chronic_illness?: number;

  @ApiProperty({ description: 'Details about chronic diseases', example: 'Diabetes, Hypertension' })
  @IsString()
  @IsOptional()
  chronic_disease?: string;

  @ApiProperty({ description: 'Indicates if the member has kidney disease (1: Yes, 0: No)', example: 1 })
  @IsOptional()
  kidney_disease?: number;

  @ApiProperty({ description: 'Name of the treatment hospital', example: 'City General Hospital' })
  @IsString()
  @IsOptional()
  treatment_hospital_name?: string;

  @ApiProperty({ description: 'Indicates if the member is undergoing dialysis (1: Yes, 0: No)', example: 1 })
  @IsOptional()
  dialysis?: number;

  @ApiProperty({ description: 'Dialysis report details', example: 'Report summary for dialysis treatment' })
  @IsString()
  @IsOptional()
  dialysis_report_img?: string;

  @ApiProperty({ example: 'dialysis_report_file_name', description: 'dialysis_report_file_name' })
  @IsString()
  dialysis_report_file_name?: string;

  @ApiProperty({ example: 'dialysis_report_file_type', description: 'dialysis_report_file_type' })
  @IsString()
  dialysis_report_file_type?: string;

  @ApiProperty({ example: 'dialysis_report_file_date', description: 'dialysis_report_file_date' })
  @IsString()
  dialysis_report_file_date?: string;

  @ApiProperty({ description: 'Beneficiary UUID', example: 'beneficiary-uuid-123' })
  @IsString()
  @IsOptional()
  beneficiary_uuid?: string;

  @ApiProperty({ description: 'uuid' })
  @IsString()
  uuid?: string;

  @ApiProperty({ description: 'comment' })
  @IsString()
  @IsOptional()
  comment?: string;

  user_id?: number;

  merchant_user_id?: number;
}
