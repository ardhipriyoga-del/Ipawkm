import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
// Backup payloads can be several MB (patients, episodes, logs, etc.).
// Keep the limit in sync with express.text below so both paths handle
// the same maximum payload size.
app.use(express.json({ limit: "10mb" }));
// Netlify/direct clients may send the JSON payload as text/plain to avoid
// CORS preflight. Parse it here as well as application/json.
app.use(express.text({ type: "text/plain", limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

export default app;
