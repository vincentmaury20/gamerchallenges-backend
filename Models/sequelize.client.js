import "dotenv/config";
import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  protocol: "postgres",
  logging: false,
  dialectOptions: {
    ssl:
      process.env.NODE_ENV === "production"
        ? { require: true, rejectUnauthorized: false }
        : false,
  },
  define: {
    createdAt: "created_at",
    updatedAt: "updated_at",
    underscored: true,
  },
});

// Test de connexion (sauf en test)
if (process.env.NODE_ENV !== "test") {
  sequelize
    .authenticate()
    .then(() => {
      console.log("✅ Connected to PostgreSQL");
    })
    .catch((err) => {
      console.error("❌ Database connection error:", err);
    });
}
