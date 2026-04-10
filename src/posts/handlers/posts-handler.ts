import { Request, Response } from "express";
import { HttpStatus } from "../../common/statuses";
import { postsService } from "../application/posts-service";
import {PaginatorPostViewModel, PostViewModel} from "../models/post-models";
import {postsQueryRepository} from "../repositories/posts-query-repository";

export const postsHandler = {
    async createPost(req: Request, res: Response) {
        try {
            const newPost = await postsService.createPost(req.body);
            res.status(HttpStatus.Created).send(newPost);
        } catch (e) {
            console.error(e);
            res.sendStatus(HttpStatus.InternalServerError);
        }
    },

    async updatePost(req: Request, res: Response) {
        try {
            const isUpdated = await postsService.updatePost(req.params.id as string, req.body);
            return isUpdated
                ? res.sendStatus(HttpStatus.NoContent)
                : res.sendStatus(HttpStatus.NotFound);
        } catch (e) {
            console.error(e);
            res.sendStatus(HttpStatus.InternalServerError);
        }
    },

    async deletePost(req: Request, res: Response) {
        try {
            const isDeleted = await postsService.deletePost(req.params.id as string);
            return isDeleted
                ? res.sendStatus(HttpStatus.NoContent)
                : res.sendStatus(HttpStatus.NotFound);
        } catch (e) {
            console.error(e);
            res.sendStatus(HttpStatus.InternalServerError);
        }
    },

    async getAllPosts(req: Request, res: Response) {
        try {
            const postsWithPaging: PaginatorPostViewModel =
                await postsQueryRepository.getAllPosts(req.query);
            res.status(HttpStatus.OK).send(postsWithPaging);
        } catch (e) {
            console.error(e);
            res.sendStatus(HttpStatus.InternalServerError);
        }
    },

    async getPostById(req: Request, res: Response) {
        try {
            const post: PostViewModel | null = await postsQueryRepository.getPostById(
                req.params.id as string,
            );
            return post
                ? res.status(HttpStatus.OK).send(post)
                : res.sendStatus(HttpStatus.NotFound);
        } catch (e) {
            console.error(e);
            res.sendStatus(HttpStatus.InternalServerError);
        }
    },


};
