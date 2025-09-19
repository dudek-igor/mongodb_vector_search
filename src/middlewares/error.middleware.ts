import type { NextFunction, Request, Response } from "express";

import { AppError } from "~/utils/app-error.utility.js";

export const ErrorMiddleware = (
  error: AppError,
  request: Request,
  response: Response,
  next: NextFunction,
) => {
  try {
    const status: number = error.status || 500;
    const message: string = error.message || "Something went wrong";

    console.error(
      `[${request.method}] ${request.path} >> Status Code:: ${status}, Message:: ${message}`,
    );

    response.status(status).json({ message });
  } catch (error) {
    next(error);
  }
};
