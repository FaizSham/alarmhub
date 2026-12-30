# AlarmHub

AlarmHub is an app to track alarms from machines.
On the screen, you can list and add devices.
It shows an error if the device name is empty or already used.
The API can also edit and delete devices, and record alarms.

It is built with Angular, NestJS and MariaDB. This is a learning project.

## How to run it

You need Node.js 22 (22.22.3 or newer) and Docker.

1. Install the packages, for the API and for the screen:

   ```bash
   npm install
   ```

   ```bash
   cd web && npm install && cd ..
   ```

2. Create your settings file, then open `.env` and set `DB_PASSWORD` and `DB_ROOT_PASSWORD`:

   ```bash
   cp .env.example .env
   ```

3. Start the database:

   ```bash
   docker compose up -d
   ```

4. Create the tables (wait a few seconds for the database to be ready):

   ```bash
   npm run typeorm -- migration:run
   ```

5. Start the API:

   ```bash
   npm run start:dev
   ```

6. In a second terminal, start the screen:

   ```bash
   cd web && npm start
   ```

- Screen: http://localhost:4200
- API documentation (Swagger): http://localhost:3000/docs

## Tables

**devices**: one row for each machine.

| Column | Meaning |
|---|---|
| `id` | number of the device |
| `name` | device name, must be unique |
| `location` | where it is, optional |
| `created_at` | when it was added |

**alarms**: one row for each alarm. A device can have many alarms, and a device with alarms cannot be deleted.

| Column | Meaning |
|---|---|
| `id` | number of the row |
| `device_id` | which device raised the alarm |
| `alid` | alarm ID |
| `alcd` | alarm code |
| `altx` | alarm text |
| `occurred_at` | when it happened |

`alid`, `alcd` and `altx` are named after the fields of a SECS/GEM S5F1 alarm report.

## Tests

The end-to-end tests need the database running.

```bash
npm test
```

```bash
npm run test:e2e
```
