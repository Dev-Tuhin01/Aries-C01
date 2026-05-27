import { Request, Response } from "express";
import File from "../model/File.ts";

export const createFile = async (req: Request, res: Response) => {
  const file = await File.create(req.body);
  res.json(file);
};

export const getFiles = async (req: Request, res: Response) => {
  const files = await File.find({ projectId: req.params.projectId });
  res.json(files);
};

export const updateFile = async (req: Request, res: Response) => {
  const file = await File.findByIdAndUpdate(
    req.params.id,
    { content: req.body.content },
    { new: true }
  );
  res.json(file);
};