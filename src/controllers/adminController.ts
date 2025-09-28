import { Request, Response } from "express";
import Activity from "../models/Activity";

export async function findTopPeople(req: Request, res: Response) {
  const tech = String(req.query.tech || "angular").toLowerCase();
  const days = Number(req.query.days ?? 30);
  const limit = Number(req.query.limit ?? 10);
  const end = new Date();
  const start = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const pipeline = [
    { $match: { techTags: tech, timestamp: { $gte: start, $lte: end } } },
    { $group: { _id: "$userId", usageCount: { $sum: 1 }, lastUsed: { $max: "$timestamp" } } },
    { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
    { $unwind: "$user" },
    { $addFields: {
        // recency normalized between 0..1, more recent -> closer to 1
        recency: {
          $cond: [ { $gt: [ "$lastUsed", start ] }, { $divide: [ { $subtract: [ "$lastUsed", start ] }, (1000 * 60 * 60 * 24 * days) ] }, 0 ]
        }
      }
    },
    { $addFields: { score: { $add: ["$usageCount", { $multiply: [5, "$recency"] } ] } } },
    { $sort: { score: -1 } },
    { $limit: limit },
    { $project: { userId: "$_id", usageCount: 1, lastUsed: 1, score: 1, "user.name": 1, "user.email": 1, "user.github.login": 1 } }
  ];

  const results = await Activity.collection.aggregate(pipeline).toArray();
  res.json(results);
}
