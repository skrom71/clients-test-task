## Install

```bash
npm install
```

## Settings

```env
NODE_ENV=development

APPLICATION_PORT=4000
APPLICATION_URL=http://localhost:${APPLICATION_PORT}
ALLOWED_ORIGIN=http://localhost:3000

POSTGRES_USER=root
POSTGRES_PASSWORD=your-pass
POSTGRES_HOST=localhost
POSTGRES_PORT=5436
POSTGRES_DB=client-test-task
POSTGRES_URI=postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}
```

## Run Postgres

```bash
docker compose up -d
```

## Prisma db push and generate

```bash
npx prisma db push && npx prisma generate
```

## Add placeholder data

```bash
npx ts-node prisma/seed.ts
```

## Run

```bash
nest start
```
