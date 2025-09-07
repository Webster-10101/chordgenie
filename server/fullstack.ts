import express from "express";
import cors from "cors";
import path from "path";
import { createServer } from "vite";
import { createRoutes } from "./routes.js";
import { MemStorage } from "./storage.js";

async function startFullStackServer() {
  const app = express();
  const port = 5000;

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Initialize storage
  const storage = new MemStorage();

  // API routes
  app.use(createRoutes(storage));

  // Health check
  app.get("/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // In development, use Vite dev server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: "spa",
      root: path.resolve(process.cwd(), "client"),
      resolve: {
        alias: {
          "@": path.resolve(process.cwd(), "client/src"),
          "@assets": path.resolve(process.cwd(), "attached_assets"),
        },
      },
    });

    app.use(vite.ssrFixStacktrace);
    app.use(vite.middlewares);
  } else {
    // In production, serve built files
    app.use(express.static(path.resolve(process.cwd(), "dist/client")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(process.cwd(), "dist/client/index.html"));
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`🎵 Songwriting App running on http://0.0.0.0:${port}`);
    console.log(`📊 API available at http://0.0.0.0:${port}/api`);
    console.log(`🎸 Ready to generate chord progressions!`);
  });
}

startFullStackServer().catch(console.error);