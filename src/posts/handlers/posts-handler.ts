import { Request, Response } from "express";
import { postsRepository } from "../repositories/posts-repository";
import { PostInputModel } from "../models/post-models";
import { blogsRepository } from "../../blogs/repositories/blogs-repository";
import { HttpStatus } from "../../common/statuses";
import { createErrorMessages } from "../../common/input-validation-result-mw";

export const postsHandler = {
  getAllPosts(req: Request, res: Response) {
    const posts = postsRepository.getAll();
    res.send(posts);
  },

  createPost(req: Request, res: Response) {
    const dto: PostInputModel = {
      title: req.body.title,
      shortDescription: req.body.shortDescription,
      content: req.body.content,
      blogId: req.body.blogId,
    };

    const blog = blogsRepository.getById(Number(dto.blogId));

    if (!blog) {
      return res.status(HttpStatus.BadRequest).json(
        createErrorMessages([
          {
            field: "blogId",
            message: "Blog not found",
          },
        ]),
      );
    }

    const newPost = postsRepository.create(dto);

    res.status(HttpStatus.Created).json(newPost);
  },

  getPostById(req: Request, res: Response) {
    const post = postsRepository.getById(req.params.id as string);

    if (!post) {
      res
        .status(HttpStatus.NotFound)
        .send(
          createErrorMessages([
            { field: "id", message: "post does not exist" },
          ]),
        );
      return;
    }

    res.send(post);
  },

  updatePost(req: Request, res: Response) {
    const id = Number(req.params.id);

    const existingPost = postsRepository.getById(id.toString());

    if (!existingPost) {
      return res
        .status(HttpStatus.NotFound)
        .send(
          createErrorMessages([
            { field: "id", message: "Blog does not exist" },
          ]),
        );
    }

    const postData: PostInputModel = {
      title: req.body.title,
      shortDescription: req.body.shortDescription,
      content: req.body.content,
      blogId: req.body.blogId,
    };

    postsRepository.update(id.toString(), postData);

    res.sendStatus(HttpStatus.NoContent);
  },

  deletePost(req: Request, res: Response) {
    const id = req.params.id as string;
    const post = postsRepository.getById(id);

    if (!post) {
      res
        .status(HttpStatus.NotFound)
        .send(
          createErrorMessages([
            { field: "id", message: "Post does not exist" },
          ]),
        );
      return;
    }

    postsRepository.delete(id);
    res.sendStatus(HttpStatus.NoContent);
  },
};
