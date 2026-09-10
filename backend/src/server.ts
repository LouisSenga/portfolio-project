import type { Server } from "node:http";
import { app } from "./app.js";
import { sequelize } from "./config/database.js";
import { env } from "./config/env.js";

let server: Server | undefined;
let isShuttingDown = false;

async function closeDatabaseAndExit(exitCode: number): Promise<never> {
  try {
    await sequelize.close();
  } catch (error) {
    console.error("Unable to close the database connection.", error);
    process.exitCode = 1;
  }

  process.exit(exitCode);
}

async function shutdown(signal: NodeJS.Signals): Promise<void> {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;
  console.info(`${signal} received. Closing server.`);

  if (!server) {
    await closeDatabaseAndExit(0);
    return;
  }

  server.close(() => {
    void closeDatabaseAndExit(0);
  });
}

process.once("SIGINT", () => {
  void shutdown("SIGINT");
});
process.once("SIGTERM", () => {
  void shutdown("SIGTERM");
});

async function startServer(): Promise<void> {
  await sequelize.authenticate();
  await sequelize.sync();

  server = app.listen(env.PORT, () => {
    console.info(`Portfolio API listening on http://localhost:${env.PORT}/api/v1`);
  });
}

void startServer().catch((error: unknown) => {
  console.error("Unable to start the API.", error);
  process.exit(1);
});
