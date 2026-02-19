import express from "express";
import { auth } from "../middleware/auth.js";
import { pool } from "../db.js";
import { runWorkflow } from "../services/runner.js";

const router = express.Router();

router.post("/save", auth, async (req,res)=>{
  const { workflow } = req.body;
  const result = await pool.query(
    "INSERT INTO automations (user_id,result) VALUES ($1,$2) RETURNING *",
    [req.user.id, JSON.stringify(workflow)]
  );
  res.json(result.rows[0]);
});

router.post("/run", auth, async (req,res)=>{
  const { workflow } = req.body;
  const result = await runWorkflow(workflow, req.user.id);
  res.json(result);
});

router.post("/schedule", auth, async (req,res)=>{
  const { id, cron } = req.body;
  await pool.query("UPDATE automations SET schedule=$1 WHERE id=$2 AND user_id=$3", [cron,id,req.user.id]);
  res.json({ success:true });
});

export default router;
