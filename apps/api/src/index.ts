import "dotenv/config";
import express from "express";
import cors from "cors";
import { taskRouter } from "./routes/task";
import { globalErrorHandler } from "./middlewares/error";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT;

app.use(taskRouter);

app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
