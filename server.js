import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bookingsRouter from "./routes/bookings.js";
import servicesRouter from "./routes/services.js";
import blogRouter from "./routes/blog.js";
import announcementsRouter from "./routes/announcements.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/bookings", bookingsRouter);
app.use("/api/services", servicesRouter);
app.use("/api/blog", blogRouter);
app.use("/api/announcements", announcementsRouter);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Taï'Nails API running on port ${PORT}`);
});

export default app;
