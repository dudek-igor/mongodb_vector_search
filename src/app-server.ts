import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import morgan from "morgan";

import { connectToDatabase } from "~/database/mongo-database.js";
// import VectorRouter from "~/modules/vector/vector.router.js";

export default class AppServer {
  private app: Application;
  // private routes = [new VectorRouter()];

  constructor(
    private environment: string,
    private port: number,
  ) {
    this.app = express();
    this.setupDatabase();
    this.setupMiddlewares();
    // this.initializeRoutes();
    this.handleRootRequest();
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
      this.app.use(route.path, route.router);
    }
  }

  private handleRootRequest = (): void => {
    this.app.get("/", (_: Request, response: Response) => {
      response.send("Welcome to the Ankork task");
    });
  };

  public bootstrap(): void {
    this.app.listen(this.port, () => {
      console.log(`Server is running at http://localhost:${this.port}`);
    });
  }
}
