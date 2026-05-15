import { Request, Response } from "express";
import * as service from "../services/jogadores-service";
import { StatisticsModel } from "../models/statistics-model";

export const getJogador = async (req: Request, res: Response) => {
  const httpResponse = await service.getJogadorService();
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getJogadorById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const httpResponse = await service.getJogadorByIdService(id);
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postJogador = async (req: Request, res: Response) => {
  const bodyValue = req.body;
  const httpResponse = await service.createJogadorService(bodyValue);

  if (httpResponse) {
    res.status(httpResponse.statusCode).json(httpResponse.body);
  }
};

export const deleteJogador = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const httpResponse = await service.deleteJogadorService(id);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updateJogador = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const bodyValue: StatisticsModel = req.body;
  const httpResponse = await service.updateJogadorService(id, bodyValue);
  res.status(httpResponse.statusCode).json(httpResponse.body);
};