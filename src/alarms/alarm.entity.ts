import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Device } from '../devices/device.entity';

@Entity('alarms')
export class Alarm {
  @PrimaryGeneratedColumn()
  id!: number;

  // Many alarms belong to one device. This makes the device_id column
  // and the foreign key. RESTRICT: a device with alarms cannot be deleted.
  @ManyToOne(() => Device, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'device_id' })
  device!: Device;

  // SECS/GEM S5F1 fields: alarm id, alarm code, alarm text.
  @Column()
  alid!: number;

  @Column()
  alcd!: number;

  @Column({ type: 'varchar', length: 255 })
  altx!: string;

  @Column({ name: 'occurred_at', type: 'datetime', precision: 6 })
  occurredAt!: Date;
}
