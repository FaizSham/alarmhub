import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DevicesService } from '../devices/devices.service';
import { Alarm } from './alarm.entity';
import { CreateAlarmDto } from './dto/create-alarm.dto';

@Injectable()
export class AlarmsService {
  constructor(
    @InjectRepository(Alarm)
    private readonly alarms: Repository<Alarm>,
    private readonly devicesService: DevicesService,
  ) {}

  async create(deviceId: number, dto: CreateAlarmDto): Promise<Alarm> {
    // Throws 404 if the device does not exist.
    const device = await this.devicesService.findOne(deviceId);
    const alarm = this.alarms.create({
      ...dto,
      occurredAt: new Date(dto.occurredAt),
      device,
    });
    return this.alarms.save(alarm);
  }

  async findByDevice(deviceId: number): Promise<Alarm[]> {
    // Without this, an unknown device would give an empty list, not 404.
    await this.devicesService.findOne(deviceId);
    return this.alarms.find({
      where: { device: { id: deviceId } },
      order: { occurredAt: 'DESC' },
    });
  }
}
