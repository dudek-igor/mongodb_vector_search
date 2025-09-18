import "dotenv/config";

import AppServer from "~/app-server.js";
import { environment } from "~/config/environment.config.js";

const server = new AppServer(environment.NODE_ENV, environment.PORT);

server.bootstrap();
