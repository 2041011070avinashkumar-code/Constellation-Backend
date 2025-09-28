import { Request, Response } from "express";
import { exchangeCodeForToken, getAuthenticatedUser } from "../services/githubService";
import User from "../models/User";
import { encrypt } from "../utils/crypto";

export async function oauthLink(req: Request, res: Response) {
  // POST /api/github/link { code, redirectUri? }
  const { code, redirectUri } = req.body;
  if (!code) return res.status(400).json({ error: "code required" });

  const tokenResp = await exchangeCodeForToken(code, redirectUri);
  const accessToken = tokenResp.access_token;
  if (!accessToken) return res.status(400).json({ error: "No access token returned from GitHub" });

  const userId = (req as any).userId;
  if (!userId) return res.status(401).json({ error: "Not authenticated" });

  // fetch GitHub profile
  const ghUser = await getAuthenticatedUser(accessToken);

  // store encrypted token and github profile info
  const enc = encrypt(accessToken);
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  user.github = {
    githubId: ghUser.id?.toString?.() || ghUser.id,
    login: ghUser.login,
    accessTokenEncrypted: enc,
    lastSync: new Date()
  };
  await user.save();

  res.json({ ok: true });
}
