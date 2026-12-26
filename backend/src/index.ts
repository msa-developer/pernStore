import express from "express";
import { ENV } from "./config/env";
import { clerkClient, clerkMiddleware, getAuth } from "@clerk/express";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: ENV.FRONTEND_URL,
  }),
);

app.use(clerkMiddleware());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(ENV.PORT, () => {
  console.log("server started");
});
