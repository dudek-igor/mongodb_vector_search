import { type NextFunction, type Request, type Response } from "express";

import type { SearchMoviesViaVectorRequest } from "./movies.dto.js";
import MoviesService from "./movies.service.js";

export default class MoviesController {
  private moviesService = new MoviesService();

  public searchMoviesViaVector = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { vector }: SearchMoviesViaVectorRequest = request.body;

      const data = await this.moviesService.similaritySearch(vector);

      response.status(200).json({
        success: true,
        data,
      });
    } catch (error) {
      next(error);
    }
  };
}
