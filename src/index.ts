import { setupApp } from "./setup-app";
import { runDb } from "./db/mongo-db";
import dotenv from "dotenv";
import express, { Express } from "express";

dotenv.config();

const app: Express = express();
setupApp(app);

const startApp = async () => {
  await runDb();

  if (process.env.NODE_ENV !== "test") {
    app.listen(process.env.PORT || 3003, () => {
      console.log(`Server is running on port ${process.env.PORT || 3003}`);
    });
  }
};

startApp().catch(console.dir);

export default app;
