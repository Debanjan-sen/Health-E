import express from "express";
import { addReport, getReport } from "../controllers/reportController.js";

const router = express.Router();


router.post("/add", addReport);   


router.get("/getReport", getReport);    

export default router;
