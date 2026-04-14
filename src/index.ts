import express from "express";
import helmet from "helmet";
import mainRoutes from "./router/main.routes.js";

const server = express();

server.use(helmet());
server.use(express.json());
server.use(express.urlencoded({ extended: true }));

server.use(mainRoutes);

server.listen(3000, () => {
  console.log("servido rodando: http://localhost:3000");
});
