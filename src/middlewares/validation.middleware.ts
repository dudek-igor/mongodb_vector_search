import { type NextFunction, type Request, type Response } from "express";
import { ZodError, type ZodType } from "zod";

import { AppError } from "~/utils/app-error.utility.js";

export class ValidationMiddleware {
  public static validateBody = (schema: ZodType) => {
    return (request: Request, _: Response, next: NextFunction): void => {
      try {
        request.body = schema.parse(request.body);
        next();
      } catch (error) {
        if (error instanceof ZodError) {
          const validationErrors = error.issues
            .map((error_) => error_.message)
            .join(", ");

          next(new AppError(400, "Validation failed: " + validationErrors));
        }

        next(new AppError(500, "Internal server error during validation"));
      }
    };
  };
}
