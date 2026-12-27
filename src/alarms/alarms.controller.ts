import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { AlarmsService } from './alarms.service';
import { CreateAlarmDto } from './dto/create-alarm.dto';

@Controller('devices/:deviceId/alarms')
export class AlarmsController {
  constructor(private readonly alarmsService: AlarmsService) {}

  @Get()
  findByDevice(@Param('deviceId', ParseIntPipe) deviceId: number) {
    return this.alarmsService.findByDevice(deviceId);
  }

  @Post()
  create(
    @Param('deviceId', ParseIntPipe) deviceId: number,
    @Body() dto: CreateAlarmDto,
  ) {
    return this.alarmsService.create(deviceId, dto);
  }
}
