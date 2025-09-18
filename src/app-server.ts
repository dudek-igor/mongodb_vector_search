import express, {
  type Application,
  type Request,
  type Response,
  type Router,
} from "express";
import morgan from "morgan";

export default class AppServer {
  private app: Application;
  private router: Router;
  private environment: string;
  private port: number;

  constructor() {
    this.environment = process.env.NODE_ENV || "development";
    this.port = Number(process.env.PORT) || 3000;
    this.app = express();
    this.router = express.Router();
    this.setupMiddlewares();
    this.initializeRoutes();
    this.handleRootRequest();
  }

  private setupMiddlewares(): void {
    this.app.use(express.json());
    this.app.use(
      this.environment === "development" ? morgan("dev") : morgan("tiny"),
    );
  }

  private initializeRoutes(): void {
    this.app.use("/", this.router);
  }

  private handleRootRequest = (): void => {
    this.router.get("/", (_: Request, response: Response) => {
      response.send("Welcome to the Ankork task");
    });
  };

  public bootstrap(): void {
    this.app.listen(this.port, () => {
      console.log(`Server is running at http://localhost:${this.port}`);
    });
  }
}
