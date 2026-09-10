import { Sequelize } from "sequelize";
import { env } from "./env.js";

const useSsl = env.NODE_ENV === "production";

export const sequelize = new Sequelize(env.DATABASE_URL, {
  dialect: "postgres",
  logging: env.NODE_ENV === "development" ? (message) => console.info(message) : false,
  dialectOptions: useSsl
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      }
    : undefined,
});
