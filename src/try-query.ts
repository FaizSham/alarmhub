import dataSource from './data-source';
import { TestAlarm } from './test-alarm.entity';

async function main() {
  await dataSource.initialize();

  const alarms = await dataSource
    .getRepository(TestAlarm)
    .createQueryBuilder('alarm')
    .where('alarm.deviceId = :id', { id: 7 })
    .orderBy('alarm.occurredAt', 'DESC')
    .limit(5)
    .getMany();

  console.log(alarms);
  await dataSource.destroy();
}

main();
