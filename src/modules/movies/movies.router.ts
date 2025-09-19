import { Router } from "express";

import { ValidationMiddleware } from "~/middlewares/validation.middleware.js";

import MoviesController from "./movies.controller.js";
import { SearchMoviesViaVectorDto } from "./movies.dto.js";

export default class MoviesRouter {
  public path = "/movies";
  public router = Router();

  private moviesController = new MoviesController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.post(
      `${this.path}/search`,
      ValidationMiddleware.validateBody(SearchMoviesViaVectorDto),
      this.moviesController.searchMoviesViaVector,
    );
  }
}
