/* eslint-disable @typescript-eslint/no-unused-vars */
import { Column, Index, OneToOne, JoinColumn, ManyToOne } from 'typeorm';

import { BaseEntity } from './base/base.entity';
import { MerchantUser } from './merchant-user.entity';
import { User } from './user.entity';

/**
 * A Medical.
 */
export class BaseMedicalEntity extends BaseEntity {
    @Column({ nullable: true, unique: true })
    uuid?: string;
  
    @Column({ nullable: true })
    general_info_uuid?: string;
  
    @Column({ nullable: true, default: 0 })
    data_approval_status?: number;
  
    @Column({ nullable: true, default: 0 })
    data_submit_status?: number;
  
    @Column({ nullable: true })
    updater_uuid?: string;
  
    @Column({ nullable: true })
    ui_created_at?: string;
  
    @Column({ nullable: true })
    ui_updated_at?: string;
  
    @Column({ nullable: true, length: 500 })
    difficulties?: string;
  
    @Column({ nullable: true, default: 0 })
    member_disability?: number; // Yes - no
  
    @Column({ nullable: true, length: 500 })
    disability?: string; // Multiple
  
    @Column({ nullable: true })
    medical_records_img?: string; // Image

    @Column({ nullable: true })
    medical_records_file_name?: string; 

    @Column({ nullable: true })
    medical_records_file_type?: string; 

    @Column({ nullable: true })
    medical_records_file_date?: string; 
  
    @Column({ nullable: true, default: 0 })
    chronic_illness?: number; // Yes - no
  
    @Column({ nullable: true, length: 500 })
    chronic_disease?: string; // Multiple
  
    @Column({ nullable: true, default: 0 })
    kidney_disease?: number; // Yes - no
  
    @Column({ nullable: true, length: 255 })
    treatment_hospital_name?: string; // Text or Dropdown
  
    @Column({ nullable: true, default: 0 })
    dialysis?: number; // Yes - no
  
    @Column({ nullable: true })
    dialysis_report_img?: string; // Image

    @Column({ nullable: true })
    dialysis_report_file_name?: string; 

    @Column({ nullable: true })
    dialysis_report_file_type?: string; 

    @Column({ nullable: true })
    dialysis_report_file_date?: string; 

    @Column({ nullable: true })
    hh_number?: string;

    @Column({ nullable: true })
    @Index()
    user_id?: number;

    @Column({ nullable: true })
    @Index()
    beneficiary_uuid?: string;

    @OneToOne(() => User, (user: User) => user.id)
    @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
    user?: User

    @Column({ nullable: true })
    @Index()
    merchant_user_id?: number;

    @ManyToOne(() => MerchantUser, (merchant_user: MerchantUser) => merchant_user.id)
    @JoinColumn({ name: 'merchant_user_id', referencedColumnName: 'id' })
    merchant_user?: MerchantUser;

    @Column({ nullable: true })
    comment?: string;

    // @Column({ nullable: true, unique: true })
    // uuid?: string;

    // @Column({ nullable: true })
    // hh_number?: string;

    // @Column({ nullable: true })
    // child_behavior_changes?: string;

    // @Column({ nullable: true })
    // response_behavior_changes?: string;

    // @Column({ nullable: true })
    // vulnerable_group?: string;

    // @Column({ nullable: true })
    // needed_health_assistance?: string;

    // @Column({ nullable: true })
    // able_to_receive_healthcare?: string;

    // @Column({ nullable: true })
    // reasons_for_no_access?: string;

    // @Column({ nullable: true })
    // accessed_healthcare_facilities?: string;

    // @Column({ nullable: true })
    // drinking_cooking?: string;

    // @Column({ nullable: true })
    // washing_bathing?: string;

    // @Column({ nullable: true })
    // hygiene_needs?: string;

    // @Column({ nullable: true })
    // agriculture?: string;

    // @Column({ nullable: true })
    // purchase_water?: string;

    // @Column({ nullable: true })
    // distress_condition?: string;

    // @Column({ nullable: true })
    // difficulty_seeing?: string;

    // @Column({ nullable: true })
    // difficulty_hearing?: string;

    // @Column({ nullable: true })
    // difficulty_walking?: string;

    // @Column({ nullable: true })
    // difficulty_remembering?: string;

    // @Column({ nullable: true })
    // difficulty_self_care?: string;

    // @Column({ nullable: true })
    // difficulty_communicating?: string;

    // @Column({ nullable: true })
    // cancer?: string;

    // @Column({ nullable: true })
    // ckdu_related_illness?: string;

    // @Column({ nullable: true })
    // heart_disease?: string;

    // @Column({ nullable: true })
    // high_blood_pressure?: string;

    // @Column({ nullable: true })
    // @Index()
    // user_id?: number;

    // @Column({ nullable: true })
    // @Index()
    // beneficiary_uuid?: string;

    // @OneToOne(() => User, (user: User) => user.id)
    // @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
    // user?: User

    // @Column({ nullable: true })
    // @Index()
    // merchant_user_id?: number;

    // @ManyToOne(() => MerchantUser, (merchant_user: MerchantUser) => merchant_user.id)
    // @JoinColumn({ name: 'merchant_user_id', referencedColumnName: 'id' })
    // merchant_user?: MerchantUser;

    // @Column({ width: 1, default: 0 })
    // data_approval_status?: number;

    // @Column({ width: 1, default: 0 })
    // data_submit_status?: number;

    // @Column({ nullable: true })
    // ui_created_at?: string;

    // @Column({ nullable: true })
    // ui_updated_at?: string;
}
