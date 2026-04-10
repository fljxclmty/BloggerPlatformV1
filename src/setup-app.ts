import express, { Express } from "express";
import { blogsRouter } from "./blogs/routers/blogs-router";
import { BLOGS_PATH, POSTS_PATH, TESTING_PATH } from "./common/paths";
import { postsRouter } from "./posts/routers/posts-router";
import { testingRouter } from "./testing/testing-router";

export const setupApp = (app: Express) => {
  app.use(express.json());

  app.get("/", (req, res) => {
    res.status(200).send("Hello world!");
  });

  app.use(BLOGS_PATH, blogsRouter);
  app.use(POSTS_PATH, postsRouter);
  app.use(TESTING_PATH, testingRouter);

  return app;
};
