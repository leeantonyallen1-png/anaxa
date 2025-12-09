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
import { serveStatic, setupVite, requestLogs } from "./vite";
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
  // Serve static assets from /api/assets/ (workaround for platform routing)
  // Platform only routes /api/* to Node.js, other paths serve static HTML
  const assetsPath = process.env.NODE_ENV === "development"
    ? path.join(process.cwd(), "dist", "public", "api", "assets")
    : path.join(import.meta.dirname, "public", "api", "assets");
  
  console.log(`[STARTUP] Assets path: ${assetsPath}`);
  console.log(`[STARTUP] Assets dir exists: ${fs.existsSync(assetsPath)}`);
  
  app.use("/api/assets", express.static(assetsPath, {
    maxAge: "1y", // Assets have content hashes, safe to cache
    immutable: true
  }));
  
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
  
  // Automation status endpoint
  const automationStatusRouter = await import("../routes/automation-status");
  app.use("/api", automationStatusRouter.default);
  
  // Diagnostic endpoint to view recent request logs
  app.get("/api/request-logs", (req, res) => {
    res.json({
      message: "Recent request logs",
      timestamp: new Date().toISOString(),
      totalLogs: requestLogs.length,
      logs: requestLogs.slice(-50) // Last 50 requests
    });
  });
  
  // Diagnostic endpoint to check assets directory
  app.get("/api/assets-diagnostic", (req, res) => {
    const assetsPath = process.env.NODE_ENV === "development"
      ? path.join(process.cwd(), "dist", "public", "api", "assets")
      : path.join(import.meta.dirname, "public", "api", "assets");
    
    let files: string[] = [];
    let error = null;
    try {
      if (fs.existsSync(assetsPath)) {
        files = fs.readdirSync(assetsPath);
      }
    } catch (e: any) {
      error = e.message;
    }
    
    res.json({
      message: "Assets directory diagnostic",
      timestamp: new Date().toISOString(),
      env: process.env.NODE_ENV || "development",
      cwd: process.cwd(),
      importMetaDirname: import.meta.dirname,
      assetsPath: assetsPath,
      assetsPathExists: fs.existsSync(assetsPath),
      files: files,
      error: error
    });
  });
  
  // Diagnostic endpoint to verify prerender middleware status
  app.get("/api/prerender-status", (req, res) => {
    const userAgent = req.headers['user-agent'] || '';
    const prerenderDir = path.join(process.cwd(), 'dist', 'public', 'prerendered');
    const indexExists = fs.existsSync(path.join(prerenderDir, 'index.html'));
    const productExists = fs.existsSync(path.join(prerenderDir, 'product/index.html'));
    
    res.json({
      message: "Prerender middleware diagnostic",
      timestamp: new Date().toISOString(),
      env: process.env.NODE_ENV || "development",
      userAgent: userAgent,
      isCrawler: /(googlebot|bingbot|yandex|duckduckbot|baiduspider|slurp|facebookexternalhit|twitterbot|linkedinbot|discordbot|slackbot|whatsapp|telegrambot|claudebot|gptbot|chatgpt|perplexitybot|anthropic|openai|gemini|bard|mistral|meta-externalagent|applebot)/i.test(userAgent),
      prerenderDir: prerenderDir,
      prerenderDirExists: fs.existsSync(prerenderDir),
      indexHtmlExists: indexExists,
      productIndexExists: productExists,
      middlewareVersion: "v2-fixed-bypass-issue",
      deploymentTimestamp: "2025-11-23T00:13:56Z"
    });
  });

  // CRITICAL: Middleware order matters!
  // 1) API routes are already mounted above
  // 2) Prerender middleware MUST run BEFORE static/SPA catch-all
  // 3) Static files and SPA fallback come last
  
  if (process.env.NODE_ENV === "development") {
    // Development: prerender → vite
    app.use(prerenderMiddleware);
    await setupVite(app, server);
  } else {
    // Production: prerender → static files → SPA catch-all
    // Prerender middleware MUST be before serveStatic()
    app.use(prerenderMiddleware);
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
