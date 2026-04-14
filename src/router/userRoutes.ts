import { Router } from "express";
import { UserController } from "../controller/useController.js";

const userController = new UserController();

const routerUser: Router = Router();

routerUser.get("/", userController.getAllControler);

export default routerUser;
