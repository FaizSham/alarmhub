import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOccurredAtIndex1798068671679 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'CREATE INDEX idx_test_alarms_occurred_at ON test_alarms (occurred_at)',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'DROP INDEX idx_test_alarms_occurred_at ON test_alarms',
    );
  }
}
