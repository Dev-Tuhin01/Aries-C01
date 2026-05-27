import express from "express";
import { createFile, getFiles, updateFile } from "../controller/File.controller.ts";

const router = express.Router();

router.post("/", createFile);
router.get("/:projectId", getFiles);
router.put("/:id", updateFile);

export default router;