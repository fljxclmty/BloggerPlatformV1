import { Router } from "express";
import { blogsHandler } from "../handlers/blogs-handler";
import { idValidation } from "../../common/id-validation";
import { inputValidationResultMiddleware } from "../../common/input-validation-result-mw";
import { superAdminGuardMiddleware } from "../../common/super-admin-mw";
import { blogInputValidation } from "../validation/blog-input-validation";

export const blogsRouter = Router({});

blogsRouter
  .get("", blogsHandler.getAllBlogs)

  .get(
    "/:id",
    idValidation,
    inputValidationResultMiddleware,
    blogsHandler.getBlogById,
  )

  .post(
    "",
    superAdminGuardMiddleware,
    blogInputValidation,
    inputValidationResultMiddleware,
    blogsHandler.createBlog,
  )

  .put(
    "/:id",
    idValidation,
    superAdminGuardMiddleware,
    blogInputValidation,
    inputValidationResultMiddleware,
    blogsHandler.updateBlog,
  )

  .delete(
    "/:id",
    superAdminGuardMiddleware,
    idValidation,
    inputValidationResultMiddleware,
    blogsHandler.deleteBlog,
  );
