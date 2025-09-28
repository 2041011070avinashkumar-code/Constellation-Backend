import User from "../models/User";
import bcrypt from "bcrypt";
import { encrypt } from "../utils/crypto";

export async function createUser(email: string, password: string, name?: string) {
  const existing = await User.findOne({ email });
  if (existing) throw new Error("User already exists");
  const hash = await bcrypt.hash(password, 10);
  const u = new User({ email, passwordHash: hash, name });
  await u.save();
  return u;
}

export async function linkGithub(userId: string, githubId: string, login: string, accessToken: string) {
  const accessTokenEncrypted = encrypt(accessToken);
  const user = await User.findByIdAndUpdate(userId, {
    github: { githubId, login, accessTokenEncrypted, lastSync: new Date() }
  }, { new: true });
  return user;
}

export async function findById(id: string) {
  return User.findById(id);
}

export async function findByEmail(email: string) {
  return User.findOne({ email });
}
