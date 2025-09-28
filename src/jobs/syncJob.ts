import { fullSyncForUser } from "../services/syncService";
import logger from "../utils/logger";

export async function runSyncJobForUser(userId: string) {
  try {
    await fullSyncForUser(userId);
    logger.info("Sync job completed for user", userId);
  } catch (err) {
    logger.error("Sync job failed", err);
  }
}
