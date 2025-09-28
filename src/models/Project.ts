import mongoose, { Schema, Document } from "mongoose";

export interface IProject extends Document {
  userId: mongoose.Types.ObjectId;
  githubRepoId: number;
  name: string;
  fullName: string;
  description?: string;
  url?: string;
  primaryLanguage?: string;
  topics?: string[];
  stars?: number;
  forks?: number;
  updatedAt?: Date;
  lastIndexedAt?: Date;
}

const ProjectSchema = new Schema<IProject>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  githubRepoId: { type: Number, index: true },
  name: String,
  fullName: String,
  description: String,
  url: String,
  primaryLanguage: String,
  topics: [String],
  stars: Number,
  forks: Number,
  updatedAt: Date,
  lastIndexedAt: Date,
}, { timestamps: true });

export default mongoose.model<IProject>("Project", ProjectSchema);
