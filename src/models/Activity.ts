import mongoose, { Schema, Document } from "mongoose";

export interface IActivity extends Document {
  userId: mongoose.Types.ObjectId;
  projectId?: mongoose.Types.ObjectId;
  type: string;
  techTags: string[];
  timestamp: Date;
  meta?: any;
}

const ActivitySchema = new Schema<IActivity>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  projectId: { type: Schema.Types.ObjectId, ref: "Project" },
  type: { type: String, default: "commit" },
  techTags: { type: [String], default: [] },
  timestamp: { type: Date, default: Date.now, index: true },
  meta: Schema.Types.Mixed,
}, { timestamps: true });

ActivitySchema.index({ techTags: 1, timestamp: -1 });

export default mongoose.model<IActivity>("Activity", ActivitySchema);
