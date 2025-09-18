import "dotenv/config";

import AppServer from "./app-server.js";

const server = new AppServer();

server.bootstrap();
