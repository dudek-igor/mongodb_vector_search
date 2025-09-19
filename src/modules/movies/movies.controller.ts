import { type NextFunction, type Request, type Response } from "express";

import type { SearchMoviesViaVectorRequest } from "./movies.dto.js";

export default class MoviesController {
  public searchMoviesViaVector = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { vector }: SearchMoviesViaVectorRequest = request.body;

      console.log("Received vector with length:", vector.length);

      response.status(200).json({
        success: true,
        data: {
          vectorLength: vector.length,
          message: "Vector processed successfully",
        },
      });
    } catch (error) {
      next(error);
    }
  };
}
