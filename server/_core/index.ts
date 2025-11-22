import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import fs from "fs";
import path from "path";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { prerenderMiddleware } from "./prerender-middleware";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  
  // Log prerendered files status at startup
  const prerenderDir = path.join(process.cwd(), 'dist', 'public', 'prerendered');
  console.log(`[STARTUP] NODE_ENV: ${process.env.NODE_ENV}`);
  console.log(`[STARTUP] process.cwd(): ${process.cwd()}`);
  console.log(`[STARTUP] Prerender directory: ${prerenderDir}`);
  console.log(`[STARTUP] Prerender dir exists: ${fs.existsSync(prerenderDir)}`);
  if (fs.existsSync(prerenderDir)) {
    const files = fs.readdirSync(prerenderDir);
    console.log(`[STARTUP] Prerendered files count: ${files.filter(f => f.endsWith('.html')).length}`);
  }
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  // OAuth callback under /api/oauth/callback
  registerOAuthRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  
  // Health check endpoint to verify server is running
  app.get("/__health", (req, res) => {
    res.json({
      server: true,
      env: process.env.NODE_ENV || "development",
      prerender: true,
      timestamp: new Date().toISOString()
    });
  });
  
  // Test endpoint to verify API routing works (not swallowed by SPA catch-all)
  app.get("/api/server-proof", (req, res) => {
    res.json({
      message: "Server API is working",
      timestamp: new Date().toISOString(),
      env: process.env.NODE_ENV || "development"
    });
  });
  
  // Serve prerendered HTML to crawlers and AI agents
  app.use(prerenderMiddleware);

  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
