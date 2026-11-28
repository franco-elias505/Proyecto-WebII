export function databaseOptions(read: (key: string) => string | undefined) {
  const port = Number(read('DB_PORT') ?? 5432);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('DB_PORT debe ser un puerto válido.');
  }
  return {
    dialect: 'postgres' as const,
    host: read('DB_HOST') ?? 'localhost',
    port,
    database: read('DB_NAME') ?? 'webii_db',
    username: read('DB_USER') ?? 'postgres',
    password: read('DB_PASSWORD'),
    dialectOptions: { connectionTimeoutMillis: 5000 },
    logging: false as const,
  };
}
