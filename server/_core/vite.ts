import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    server: serverOptions,
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express) {
  const distPath =
    process.env.NODE_ENV === "development"
      ? path.resolve(import.meta.dirname, "../..", "dist", "public")
      : path.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }

  // Serve .html files for clean URLs (e.g., /product → product.html)
  app.use((req, res, next) => {
    // Add debug header to prove middleware is running
    res.setHeader('X-SSR-Middleware', 'running');
    
    // Log all requests
    const ua = req.get('user-agent')?.substring(0, 50) || 'no-ua';
    console.log(`[MW-Entry] ${req.path} | UA: ${ua}`);
    
    // Skip if it's already a file with extension or API route
    if (req.path.includes('.') || req.path.startsWith('/api')) {
      console.log(`[MW-Skip] ${req.path} (has extension or is API)`);
      return next();
    }
    
    // Skip root path (handled by index.html)
    if (req.path === '/') {
      return next();
    }
    
    // Check if there's a .html file for this path
    const cleanPath = req.path.replace(/^\//,  '').replace(/\/$/, '');
    const htmlFilePath = path.join(distPath, `${cleanPath}.html`);
    
    console.log(`[SSR-MW] Request: ${req.path} → checking for: ${htmlFilePath}`);
    console.log(`[SSR-MW] File exists: ${fs.existsSync(htmlFilePath)}`);
    
    if (fs.existsSync(htmlFilePath) && fs.statSync(htmlFilePath).isFile()) {
      console.log(`[SSR-MW] ✓ Serving ${cleanPath}.html`);
      res.setHeader('X-SSR-Served', cleanPath + '.html');
      return res.sendFile(htmlFilePath);
    }
    
    console.log(`[SSR-MW] ✗ No .html file found, falling through`);
    // Fall through to static file serving
    next();
  });
  
  // Serve static files (JS, CSS, images, etc.)
  app.use((req, res, next) => {
    console.log(`[Static-Before] ${req.path}`);
    next();
  });
  app.use(express.static(distPath, { index: false }));
  app.use((req, res, next) => {
    console.log(`[Static-After] ${req.path} (not found, falling through)`);
    next();
  });

  // Final fallback to root index.html for SPA routing
  // Skip API routes and files with extensions
  app.get("*", (req, res, next) => {
    // Don't intercept API routes
    if (req.path.startsWith("/api")) {
      return next();
    }
    
    // Don't intercept files with extensions (e.g., .txt, .xml, .json)
    if (path.extname(req.path)) {
      return next();
    }
    
    // Serve SPA shell for client-side routes
    console.log(`[SPA-Catchall] Serving index.html for: ${req.path}`);
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}
