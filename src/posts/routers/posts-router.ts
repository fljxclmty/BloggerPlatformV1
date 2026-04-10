import { Router } from "express";
import { postsHandler } from "../handlers/posts-handler";
import { idValidation } from "../../common/id-validation";
import { inputValidationResultMiddleware } from "../../common/input-validation-result-mw";
import { superAdminGuardMiddleware } from "../../common/super-admin-mw";
import { postInputValidation } from "../validation/post-input-validation";

export const postsRouter = Router({});

postsRouter
  .get("", postsHandler.getAllPosts)

  .get(
    "/:id",
    idValidation,
    inputValidationResultMiddleware,
    postsHandler.getPostById,
  )

  .post(
    "",
    superAdminGuardMiddleware,
    postInputValidation,
    inputValidationResultMiddleware,
    postsHandler.createPost,
  )

  .put(
    "/:id",
    idValidation,
    superAdminGuardMiddleware,
    postInputValidation,
    inputValidationResultMiddleware,
    postsHandler.updatePost,
  )

  .delete(
    "/:id",
    superAdminGuardMiddleware,
    idValidation,
    inputValidationResultMiddleware,
    postsHandler.deletePost,
  );
