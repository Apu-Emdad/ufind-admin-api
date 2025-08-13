import { PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export abstract class BaseEntity {
    @PrimaryGeneratedColumn()
    id?: number;

    // @CreateDateColumn({ type: 'timestamp', nullable: true, select: false, default: () => 'CURRENT_TIMESTAMP' })
    // created_at?: Date;

    // @UpdateDateColumn({ type: 'timestamp', nullable: true, select: true, default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    // updated_at?: Date;

    @CreateDateColumn({ type: 'timestamp', nullable: true, select: false })
    created_at?: Date;

    @UpdateDateColumn({ type: 'timestamp', nullable: true, select: true })
    updated_at?: Date;

    /* Cannot add referrence with user entity because of seeding failed! */
    /* TypeError: Class extends value undefined is not a constructor or null */
    @Column({ nullable: true, select: false })
    updated_by?: number;

    @Column({ nullable: true, select: false })
    created_by?: number;
}
