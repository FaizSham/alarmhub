import dataSource from './data-source';

async function main() {
  await dataSource.initialize();

  try {
    await dataSource.transaction(async (manager) => {
      await manager.query(
        "INSERT INTO tx_demo (id, note) VALUES (3, 'step 1')",
      );
      await manager.query(
        "INSERT INTO tx_demo (id, note) VALUES (1, 'step 2')",
      );
    });
  } catch (e) {
    console.log('FAILED:', (e as Error).message);
  }

  console.log(await dataSource.query('SELECT * FROM tx_demo'));
  await dataSource.destroy();
}

main();
