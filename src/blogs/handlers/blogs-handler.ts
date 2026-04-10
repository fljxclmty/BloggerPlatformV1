import { Request, Response } from "express";
import { blogsRepository } from "../repositories/blogs-repository";

import { db } from "../../db/in-memory-db";
import { HttpStatus } from "../../common/statuses";
import { BlogInputModel, BlogViewModel } from "../models/blog-models";
import { createErrorMessages } from "../../common/input-validation-result-mw";

export const blogsHandler = {
  getAllBlogs(req: Request, res: Response) {
    const blogs = blogsRepository.getAll();
    res.send(blogs);
  },

  createBlog(req: Request, res: Response) {
    const newBlog: BlogViewModel = {
      id: (db.blogs.length
        ? +db.blogs[db.blogs.length - 1].id + 1
        : 1
      ).toString(),
      name: req.body.name,
      description: req.body.description,
      websiteUrl: req.body.websiteUrl,
    };

    const blog = blogsRepository.create(newBlog);
    res.status(HttpStatus.Created).send(blog);
  },

  getBlogById(req: Request, res: Response) {
    const blog = blogsRepository.getById(Number(req.params.id));

    if (!blog) {
      res
        .status(HttpStatus.NotFound)
        .send(
          createErrorMessages([
            { field: "id", message: "Blog does not exist" },
          ]),
        );
      return;
    }

    res.send(blog);
  },

  updateBlog(req: Request, res: Response) {
    const id = Number(req.params.id);

    const existingBlog = blogsRepository.getById(id);

    if (!existingBlog) {
      return res
        .status(HttpStatus.NotFound)
        .send(
          createErrorMessages([
            { field: "id", message: "Blog does not exist" },
          ]),
        );
    }

    const blogData: BlogInputModel = {
      name: req.body.name,
      description: req.body.description,
      websiteUrl: req.body.websiteUrl,
    };

    blogsRepository.update(id, blogData);

    res.sendStatus(HttpStatus.NoContent);
  },

  deleteBlog(req: Request, res: Response) {
    const id = req.params.id;
    const blog = blogsRepository.getById(Number(id));

    if (!blog) {
      res
        .status(HttpStatus.NotFound)
        .send(
          createErrorMessages([
            { field: "id", message: "Blog does not exist" },
          ]),
        );
      return;
    }

    blogsRepository.delete(Number(id));
    res.sendStatus(HttpStatus.NoContent);
  },
};
