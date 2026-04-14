import { Router } from "express";
import routerUser from "./userRoutes.js";

const router: Router = Router();

router.use("/user", routerUser);

export default router;
