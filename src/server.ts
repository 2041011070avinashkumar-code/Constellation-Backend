import app from "./app";
import dotenv from "dotenv";
dotenv.config();
import connectDB  from "./config/db";
import { PORT } from "./config/env";

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
}

start().catch(err => {
  console.error(err);
  process.exit(1);
});
