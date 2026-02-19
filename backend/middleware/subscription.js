import { query } from "../db.js";

export async function checkSubscription(req, res, next) {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ error: "Unauthorized" });

    const result = await query(
      "SELECT subscription_status, plan FROM users WHERE id = $1",
      [user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    const { subscription_status, plan } = result.rows[0];
    
    if (subscription_status !== "active") {
      return res.status(403).json({ error: "Subscription required" });
    }

    req.subscription = { plan, status: subscription_status };
    next();
  } catch (err) {
    console.error("Subscription check error:", err);
    res.status(500).json({ error: "Server error" });
  }
}
