import { Request, Response } from "express";
import * as service from "../services/players-service";

export const getPlayers = async (req: Request, res: Response) => {
  const response = await service.getPlayerService();
  res.status(response.statusCode).json(response.body);
};