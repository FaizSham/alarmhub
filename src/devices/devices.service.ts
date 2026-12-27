import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Device } from './device.entity';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';

@Injectable()
export class DevicesService {
  constructor(
    @InjectRepository(Device)
    private readonly devices: Repository<Device>,
  ) {}

  async findAll(): Promise<Device[]> {
    return this.devices.find();
  }

  async create(dto: CreateDeviceDto): Promise<Device> {
    const device = this.devices.create(dto);
    try {
      return await this.devices.save(device);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { errno?: number }).errno === 1062
      ) {
        throw new ConflictException(`Device name ${dto.name} already exists`);
      }
      throw error;
    }
  }

  async findOne(id: number): Promise<Device> {
    const device = await this.devices.findOneBy({ id });
    if (!device) {
      throw new NotFoundException(`Device ${id} not found`);
    }
    return device;
  }

  async remove(id: number): Promise<void> {
    const device = await this.findOne(id);
    try {
      await this.devices.remove(device);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { errno?: number }).errno === 1451
      ) {
        throw new ConflictException(
          `Device ${id} has alarms and cannot be deleted`,
        );
      }
      throw error;
    }
  }

  async update(id: number, dto: UpdateDeviceDto): Promise<Device> {
    const device = await this.findOne(id);
    Object.assign(device, dto);
    try {
      return await this.devices.save(device);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { errno?: number }).errno === 1062
      ) {
        throw new ConflictException(`Device name ${dto.name} already exists`);
      }
      throw error;
    }
  }
}
