import mongoose, { Schema, Document } from "mongoose";

export interface IGithubInfo {
  githubId?: string;
  login?: string;
  accessTokenEncrypted?: string; // encrypted token
  lastSync?: Date;
}

export interface IUser extends Document {
  name?: string;
  email: string;
  passwordHash?: string;
  role: "user" | "admin";
  github?: IGithubInfo;
}

const GithubSchema = new Schema<IGithubInfo>({
  githubId: { type: String },
  login: { type: String },
  accessTokenEncrypted: { type: String },
  lastSync: { type: Date }
}, { _id: false });

const UserSchema = new Schema<IUser>({
  name: { type: String },
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  github: { type: GithubSchema, default: {} }
}, { timestamps: true });

export default mongoose.model<IUser>("User", UserSchema);
