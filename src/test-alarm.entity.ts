import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('test_alarms')
export class TestAlarm {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'device_id' })
  deviceId: number;

  @Column()
  message: string;

  @Column({ name: 'occurred_at' })
  occurredAt: Date;
}
