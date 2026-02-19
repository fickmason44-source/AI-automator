import express from "express";
import { pool } from "../db.js";
import { auth } from "../middleware/auth.js";
import crypto from "crypto";

const router = express.Router();

function generateCode() {
  return crypto.randomBytes(6).toString("hex");
}

//
// Join affiliate program
//
router.post("/join", auth, async (req, res) => {
  const code = generateCode();

  const result = await pool.query(
    "INSERT INTO affiliates (user_id, referral_code) VALUES ($1,$2) RETURNING *",
    [req.user.id, code]
  );

  res.json({
    message: "Affiliate account created",
    referralCode: code,
    referralLink: `https://yourdomain.com/signup?ref=${code}`
  });
});

//
// Get affiliate stats
//
router.get("/stats", auth, async (req, res) => {

  const affiliate = await pool.query(
    "SELECT * FROM affiliates WHERE user_id=$1",
    [req.user.id]
  );

  if (!affiliate.rows[0]) {
    return res.json({ error: "Not an affiliate" });
  }

  const commissions = await pool.query(
    "SELECT SUM(amount) FROM commissions WHERE affiliate_id=$1",
    [affiliate.rows[0].id]
  );

  res.json({
    referralCode: affiliate.rows[0].referral_code,
    totalEarned: commissions.rows[0].sum || 0
  });
});

//
// Get commissions for affiliate
//
router.get("/commissions", auth, async (req, res) => {
  const affiliate = await pool.query(
    "SELECT id FROM affiliates WHERE user_id=$1",
    [req.user.id]
  );

  if (!affiliate.rows[0]) {
    return res.status(404).json({ error: "Not an affiliate" });
  }

  const commissions = await pool.query(
    "SELECT c.*, u.email FROM commissions c JOIN users u ON c.referred_user_id=u.id WHERE c.affiliate_id=$1 ORDER BY c.created_at DESC",
    [affiliate.rows[0].id]
  );

  res.json(commissions.rows);
});

//
// Mark commission as paid
//
router.put("/commissions/:id/pay", auth, async (req, res) => {
  const affiliate = await pool.query(
    "SELECT id FROM affiliates WHERE user_id=$1",
    [req.user.id]
  );

  if (!affiliate.rows[0]) {
    return res.status(404).json({ error: "Not an affiliate" });
  }

  const commission = await pool.query(
    "SELECT * FROM commissions WHERE id=$1 AND affiliate_id=$2",
    [req.params.id, affiliate.rows[0].id]
  );

  if (!commission.rows[0]) {
    return res.status(404).json({ error: "Commission not found" });
  }

  await pool.query(
    "UPDATE commissions SET paid=true WHERE id=$1",
    [req.params.id]
  );

  res.json({ message: "Commission marked as paid" });
});

//
// Get referrals for affiliate
//
router.get("/referrals", auth, async (req, res) => {
  const affiliate = await pool.query(
    "SELECT id FROM affiliates WHERE user_id=$1",
    [req.user.id]
  );

  if (!affiliate.rows[0]) {
    return res.status(404).json({ error: "Not an affiliate" });
  }

  const referrals = await pool.query(
    "SELECT r.*, u.email, u.created_at as signup_date FROM referrals r JOIN users u ON r.referred_user_id=u.id WHERE r.affiliate_id=$1 ORDER BY r.created_at DESC",
    [affiliate.rows[0].id]
  );

  res.json(referrals.rows);
});

export default router;
