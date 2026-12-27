import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAlarms1798333377073 implements MigrationInterface {
  name = 'CreateAlarms1798333377073';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`alarms\` (\`id\` int NOT NULL AUTO_INCREMENT, \`alid\` int NOT NULL, \`alcd\` int NOT NULL, \`altx\` varchar(255) NOT NULL, \`occurred_at\` datetime(6) NOT NULL, \`device_id\` int NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`alarms\` ADD CONSTRAINT \`FK_cbc3235a029fabbab2fbadfce57\` FOREIGN KEY (\`device_id\`) REFERENCES \`devices\`(\`id\`) ON DELETE RESTRICT ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`alarms\` DROP FOREIGN KEY \`FK_cbc3235a029fabbab2fbadfce57\``,
    );
    await queryRunner.query(`DROP TABLE \`alarms\``);
  }
}
