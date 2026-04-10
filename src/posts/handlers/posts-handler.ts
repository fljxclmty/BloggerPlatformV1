import { PostDbModel, PostViewModel } from "../models/post-models";
import { Request, Response } from "express";
import { postsRepository } from "../repositories/posts-repository";
import { HttpStatus } from "../../common/statuses";

const postMapper = (post: PostDbModel): PostViewModel => {
  return {
    id: post._id.toString(),
    title: post.title,
    shortDescription: post.shortDescription,
    content: post.content,
    blogId: post.blogId,
    blogName: post.blogName,
    createdAt: post.createdAt,
  };
};

export const postsHandler = {
  async getAllPosts(req: Request, res: Response) {
    const posts = await postsRepository.getAllPosts();
    res.status(HttpStatus.OK).send(posts.map(postMapper));
  },

  async getPostById(req: Request, res: Response) {
    const post = await postsRepository.getPostById(req.params.id as string);

    if (!post) {
      res.sendStatus(HttpStatus.NotFound);
      return;
    }

    res.status(HttpStatus.OK).send(postMapper(post));
  },

  async createPost(req: Request, res: Response) {
    const newPost: PostDbModel | null = await postsRepository.createPost(
      req.body,
    );

    if (!newPost) {
      res.sendStatus(HttpStatus.NotFound);
      return;
    }

    res.status(HttpStatus.Created).send(postMapper(newPost));
  },

  async updatePost(req: Request, res: Response) {
    const updatedPost = await postsRepository.updatePost(
      req.params.id as string,
      req.body,
    );

    if (!updatedPost) {
      res.sendStatus(HttpStatus.NotFound);
      return;
    }

    res.sendStatus(HttpStatus.NoContent);
  },

  async deletePost(req: Request, res: Response) {
    const isDeleted = await postsRepository.deletePost(req.params.id as string);

    if (!isDeleted) {
      res.sendStatus(HttpStatus.NotFound);
      return;
    }

    res.sendStatus(HttpStatus.NoContent);
  },
};
