import {blogsService} from "../application/blogs-service";
import {HttpStatus} from "../../common/statuses";
import { Request, Response } from "express";
import {blogsQueryRepository} from "../repositories/blogs-query-repository";
import {BlogViewModel, PaginatorBlogViewModel} from "../models/blog-models";

export const blogsHandler = {
  async createBlog(req: Request, res: Response) {
    try {
      const newBlog = await blogsService.createBlog(req.body);
      res.status(HttpStatus.Created).send(newBlog);
    } catch (e) {
      console.error(e);
      res.sendStatus(HttpStatus.InternalServerError);
    }
  },

  async createPostForSpecificBlog(req: Request, res: Response) {
    try {
      const blog = await blogsQueryRepository.getBlogById(req.params.blogId as string);
      if (!blog) {
        return res.sendStatus(HttpStatus.NotFound); // Вернет 404, как хочет тест
      }

      const newPostForTheBlog = await blogsService.createPostForSpecificBlog(
          req.params.blogId as string,
          req.body,
      );

      res.status(HttpStatus.Created).send(newPostForTheBlog);
    } catch (e) {
      console.error(e);
      res.sendStatus(HttpStatus.InternalServerError);
    }
  },

  async updateBlog(req: Request, res: Response) {
    try {
      const isUpdated = await blogsService.updateBlog(req.params.id as string, req.body);
      return isUpdated
          ? res.sendStatus(HttpStatus.NoContent)
          : res.sendStatus(HttpStatus.NotFound);
    } catch (e) {
      console.error(e);
      res.sendStatus(HttpStatus.InternalServerError);
    }
  },

  async deleteBlog(req: Request, res: Response) {
    try {
      const isDeleted = await blogsService.deleteBlog(req.params.id as string);
      return isDeleted
          ? res.sendStatus(HttpStatus.NoContent)
          : res.sendStatus(HttpStatus.NotFound);
    } catch (e) {
      console.error(e);
      res.sendStatus(HttpStatus.InternalServerError);
    }
  },

  async getAllBlogs(req: Request, res: Response) {
    try {
      const blogsWithPaging: PaginatorBlogViewModel  =
          await blogsQueryRepository.getAllBlogs(req.query);
      res.status(HttpStatus.OK).send(blogsWithPaging);
    } catch (e) {
      console.error(e);
      res.sendStatus(HttpStatus.InternalServerError);
    }
  },

  async getAllPostsForBlogById(req: Request, res: Response) {
    try {
      const blog = await blogsQueryRepository.getBlogById(req.params.blogId as string);

      if (!blog) {
        return res.sendStatus(HttpStatus.NotFound);
      }

      const postsWithPaging = await blogsQueryRepository.getAllPostsForBlogById(
          req.params.blogId as string,
          req.query,
      );

      res.status(HttpStatus.OK).send(postsWithPaging);
    } catch (e) {
      console.error(e);
      res.sendStatus(HttpStatus.InternalServerError);
    }
  },

  async getBlogById(req: Request, res: Response) {
    try {
      const blog: BlogViewModel | null = await blogsQueryRepository.getBlogById(
          req.params.id as string,
      );
      return blog
          ? res.status(HttpStatus.OK).send(blog)
          : res.sendStatus(HttpStatus.NotFound);
    } catch (e) {
      console.error(e);
      res.sendStatus(HttpStatus.InternalServerError);
    }
  },




};