import { Request, Response } from "express";
import { BlogDbModel, BlogViewModel } from "../models/blog-models";
import { HttpStatus } from "../../common/statuses";
import { blogsRepository } from "../repositories/blogs-repository";

const blogMapper = (blog: BlogDbModel): BlogViewModel => {
  return {
    id: blog._id.toString(),
    name: blog.name,
    description: blog.description,
    websiteUrl: blog.websiteUrl,
    createdAt: blog.createdAt,
    isMembership: blog.isMembership,
  };
};

export const blogsHandler = {
  async getAllBlogs(req: Request, res: Response) {
    const blogs = await blogsRepository.getAllBlogs();
    res.status(HttpStatus.OK).send(blogs.map(blogMapper));
  },

  async getBlogById(req: Request, res: Response) {
    const blog = await blogsRepository.getBlogById(req.params.id as string);
    if (!blog) {
      res.sendStatus(HttpStatus.NotFound);
      return;
    }

    res.status(HttpStatus.OK).send(blogMapper(blog));
  },

  async createBlog(req: Request, res: Response) {
    const newBlog = await blogsRepository.createBlog(req.body);
    res.status(HttpStatus.Created).send(blogMapper(newBlog));
  },

  async updateBlog(req: Request, res: Response) {
    const updatedBlog = await blogsRepository.updateBlog(
      req.params.id as string,
      req.body,
    );
    if (!updatedBlog) {
      res.sendStatus(HttpStatus.NotFound);
      return;
    } else {
      res.sendStatus(HttpStatus.NoContent);
      return;
    }
  },

  async deleteBlog(req: Request, res: Response) {
    const deletedBlog = await blogsRepository.deleteBlog(
      req.params.id as string,
    );
    if (!deletedBlog) {
      res.sendStatus(HttpStatus.NotFound);
      return;
    } else {
      res.sendStatus(HttpStatus.NoContent);
      return;
    }
  },
};
