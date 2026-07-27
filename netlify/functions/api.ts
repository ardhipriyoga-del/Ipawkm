/**
 * Netlify Function — API proxy
 *
 * Membungkus Express app menggunakan serverless-http sehingga semua route
 * di artifacts/api-server/src/routes/* bisa diakses lewat Netlify Functions.
 *
 * Redirect rule di netlify.toml mengarahkan /api/* ke fungsi ini.
 * Express app menerima path asli (/api/...) sehingga routing tetap benar.
 *
 * Pino (structured logger) diganti dengan logger sederhana karena
 * Netlify Functions tidak mendukung worker threads yang dipakai pino.
 */

import express, { type Express } from "express";
import cors from "cors";
import serverless from "serverless-http";
import router from "../../artifacts/api-server/src/routes/index.js";

const app: Express = express();

// CORS — izinkan semua origin (Netlify CDN domain akan berbeda dari fungsi)
app.use(cors({ origin: true, credentials: true }));

// Body parsers — sama dengan app.ts di api-server
app.use(express.json({ limit: "10mb" }));
app.use(express.text({ type: "text/plain", limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Mount semua API routes
app.use("/api", router);

// Handler Netlify
export const handler = serverless(app);
