import cron from "node-cron";
import { pool } from "../db.js";
import { runWorkflow } from "./runner.js";

export async function startScheduler() {
  cron.schedule("* * * * *", async () => {
    const result = await pool.query("SELECT * FROM automations WHERE schedule IS NOT NULL");
    for (const automation of result.rows) {
      if (cron.validate(automation.schedule)) {
        cron.schedule(automation.schedule, async () => {
          await runWorkflow(JSON.parse(automation.result), automation.user_id);
          await pool.query("UPDATE automations SET last_run=NOW() WHERE id=$1", [automation.id]);
        });
      }
    }
  });
}
    );

    for (const automation of result.rows) {
      scheduleAutomation(automation.id, automation.schedule_cron);
    }

    console.log(`Initialized ${result.rows.length} scheduled automations`);
  } catch (err) {
    console.error('Error initializing scheduled automations:', err);
  }
};

export default { scheduleAutomation, cancelScheduledAutomation, initializeScheduledAutomations };
