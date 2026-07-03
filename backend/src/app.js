import express from "express";
import "dotenv/config";
import cors from "cors"
import rateLimit from "express-rate-limit";
import noteRoute from "./route/note.route.js";
import { ConnectDB } from "./config/db.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({origin:process.env.CLIENT_URL}))
app.use(rateLimit({
  windowMs:15 * 60 * 60, // 15 min
  limit:100,
  message:{
    success:false,
    message:"To many Request"
  }
}))
app.use("/api/note", noteRoute);

app.listen(port, async () => {
  await ConnectDB();
  console.log(`Server is up port ${port} `);
});
