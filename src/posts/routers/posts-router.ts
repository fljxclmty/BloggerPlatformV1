import { Router } from "express";
import { postsHandler } from "../handlers/posts-handler";
import { idValidation } from "../../common/id-validation";
import { inputValidationResultMiddleware } from "../../common/input-validation-result-mw";
import { superAdminGuardMiddleware } from "../../common/super-admin-mw";
import { postInputValidation } from "../validation/post-input-validation";

export const postsRouter = Router();

postsRouter.get("/", postsHandler.getAllPosts);

postsRouter.get(
  "/:id",
  idValidation,
  inputValidationResultMiddleware,
  postsHandler.getPostById,
);

postsRouter.post(
  "/",
  superAdminGuardMiddleware,
  postInputValidation,
  inputValidationResultMiddleware,
  postsHandler.createPost,
);

postsRouter.put(
  "/:id",
  superAdminGuardMiddleware,
  idValidation,
  postInputValidation,
  inputValidationResultMiddleware,
  postsHandler.updatePost,
);

postsRouter.delete(
  "/:id",
  superAdminGuardMiddleware,
  idValidation,
  inputValidationResultMiddleware,
  postsHandler.deletePost,
);
