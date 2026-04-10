import { Router } from "express";
import { client } from "../db/mongo-db";
import { HttpStatus } from "../common/statuses";

export const testingRouter = Router();

testingRouter.delete("/all-data", async (req: any, res: any) => {
  try {
    const db = client.db();

    await db.collection("blogs").deleteMany({});
    await db.collection("posts").deleteMany({});

    res.sendStatus(HttpStatus.NoContent);
  } catch (e) {
    console.error("❌ Error during data deletion:", e);
    res.sendStatus(500);
  }
});
