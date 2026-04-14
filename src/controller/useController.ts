import { type Request, type Response } from "express";

export class UserController {
  getAllControler = (req: Request, res: Response) => {
    res.status(200).json({ ping: "pong" });
  };
}
