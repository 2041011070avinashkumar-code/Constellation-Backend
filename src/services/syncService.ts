import User from "../models/User";
import Project from "../models/Project";
import Activity from "../models/Activity";
import { getUserRepos, getRepoLanguages } from "./githubService";
import logger from "../utils/logger";
import { decrypt } from "../utils/crypto";

export async function fullSyncForUser(userId: string) {
  const user = await User.findById(userId);
  if (!user || !user.github || !user.github.accessTokenEncrypted) throw new Error("GitHub not linked");

  const accessTokenEnc = user.github.accessTokenEncrypted as string;
  const accessToken = decrypt(accessTokenEnc);

  const repos = await getUserRepos(accessToken);
  logger.info(`Found ${repos.length} repos for ${user.email}`);

  for (const r of repos) {
    try {
      const doc = await Project.findOneAndUpdate({ githubRepoId: r.id, userId: user._id }, {
        userId: user._id,
        githubRepoId: r.id,
        name: r.name,
        fullName: r.full_name,
        description: r.description,
        url: r.html_url,
        primaryLanguage: r.language,
        topics: r.topics || [],
        stars: r.stargazers_count,
        forks: r.forks_count,
        updatedAt: r.updated_at ? new Date(r.updated_at) : undefined,
        lastIndexedAt: new Date()
      }, { upsert: true, new: true, setDefaultsOnInsert: true });

      // languages API
      const langs = await getRepoLanguages(accessToken, r.owner.login, r.name);
      const techTags = Object.keys(langs || {}).map(t => t.toLowerCase());

      await Activity.create({
        userId: user._id,
        projectId: doc._id,
        type: "repo_snapshot",
        techTags,
        timestamp: new Date(),
        meta: { repoId: r.id }
      });
    } catch (err: any) {
      logger.error("Error syncing repo", r.full_name, err?.message || err);
    }
  }

  user.github.lastSync = new Date();
  await user.save();
}
