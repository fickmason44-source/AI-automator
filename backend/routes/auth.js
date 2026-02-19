import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";

const router = express.Router();

router.post("/register", async (req, res) => {

  const { email, password, referralCode } = req.body;

  const hash = await bcrypt.hash(password, 10);

  const user = await pool.query(
    "INSERT INTO users (email,password) VALUES ($1,$2) RETURNING id",
    [email, hash]
  );

  const userId = user.rows[0].id;

  // Track referral
  if (referralCode) {

    const affiliate = await pool.query(
      "SELECT * FROM affiliates WHERE referral_code=$1",
      [referralCode]
    );

    if (affiliate.rows[0]) {

      await pool.query(
        "INSERT INTO referrals (affiliate_id,referred_user_id) VALUES ($1,$2)",
        [affiliate.rows[0].id, userId]
      );
    }
  }

  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET);

  res.json({ token });
});

router.post("/login", async (req,res)=>{
  const { email, password } = req.body;
  const result = await pool.query("SELECT * FROM users WHERE email=$1",[email]);
  const user = result.rows[0];
  if (!user) return res.status(401).json({ error: "User not found" });
  const valid = await bcrypt.compare(password,user.password);
  if (!valid) return res.status(401).json({ error: "Wrong password" });
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
  res.json({ token });
});

export default router;
