import express, { type Application } from "express";
import morgan from "morgan";

import { connectToDatabase } from "~/database/mongo-database.js";
import { ErrorMiddleware } from "~/middlewares/error.middleware.js";
import MoviesRouter from "~/modules/movies/movies.router.js";

export default class AppServer {
  private app: Application;
  private routes = [new MoviesRouter()];

  constructor(
    private environment: string,
    private port: number,
  ) {
    this.app = express();
    this.setupDatabase();
    this.setupMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private async setupDatabase() {
    try {
      await connectToDatabase();
      console.log("Database connected");
    } catch (error) {
      console.error("Error connecting to database", error);
      process.exit(1);
    }
  }

  private setupMiddlewares(): void {
    this.app.use(express.json());
    this.app.use(
      this.environment === "development" ? morgan("dev") : morgan("tiny"),
    );
  }

  private initializeRoutes(): void {
    for (const route of this.routes) {
      this.app.use("/", route.router);
    }
  }

  private initializeErrorHandling() {
    this.app.use(ErrorMiddleware);
  }

  public bootstrap(): void {
    this.app.listen(this.port, () => {
      console.log(`Server is running at http://localhost:${this.port}`);
    });
  }
}
