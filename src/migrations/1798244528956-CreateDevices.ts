import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateDevices1798244528956 implements MigrationInterface {
  name = 'CreateDevices1798244528956';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`devices\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, \`location\` varchar(255) NULL, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_25a895dfc7796eab1da289796f\` (\`name\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX \`IDX_25a895dfc7796eab1da289796f\` ON \`devices\``,
    );
    await queryRunner.query(`DROP TABLE \`devices\``);
  }
}
