import express from "express";
import { pool } from "../db.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (req,res)=>{
  const result = await pool.query("SELECT * FROM templates");
  res.json(result.rows);
});

router.post("/install", auth, async (req,res)=>{
  const { templateId } = req.body;
  const template = await pool.query("SELECT * FROM templates WHERE id=$1",[templateId]);
  const workflow = template.rows[0].workflow;
  const automation = await pool.query("INSERT INTO automations (user_id,result) VALUES ($1,$2) RETURNING *",[req.user.id,workflow]);
  res.json(automation.rows[0]);
});

export default router;
