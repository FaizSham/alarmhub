import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Device } from './device.entity';
import { DevicesService } from './devices.service';

describe('DevicesService', () => {
  it('returns the device when it exists', async () => {
    // fake database that "finds" a device
    const fakeRepo = {
      findOneBy: jest.fn().mockResolvedValue({ id: 1, name: 'Etcher' }),
    };
    const service = new DevicesService(
      fakeRepo as unknown as Repository<Device>,
    );

    const device = await service.findOne(1);

    expect(device.name).toBe('Etcher');
  });

  it('throws 404 when the device does not exist', async () => {
    const fakeRepo = {
      findOneBy: jest.fn().mockResolvedValue(null),
    };
    const service = new DevicesService(
      fakeRepo as unknown as Repository<Device>,
    );

    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });
});
