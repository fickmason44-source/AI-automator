import { pool } from "../db.js";

export async function createCommission(userId, amount) {

  const referral = await pool.query(
    "SELECT * FROM referrals WHERE referred_user_id=$1",
    [userId]
  );

  if (!referral.rows[0]) return;

  const affiliateId = referral.rows[0].affiliate_id;

  const commission = amount * 0.20;

  await pool.query(
    "INSERT INTO commissions (affiliate_id,referred_user_id,amount) VALUES ($1,$2,$3)",
    [affiliateId, userId, commission]
  );

  await pool.query(
    "UPDATE affiliates SET total_earned = total_earned + $1 WHERE id=$2",
    [commission, affiliateId]
  );
}
