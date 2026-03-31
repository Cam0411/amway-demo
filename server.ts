import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fetch from "node-fetch"; // Need to check if node-fetch is installed, or use native fetch in Node 18+

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Pancake CRM
  app.post("/api/contact", async (req, res) => {
    const { name, phone_number, email, note } = req.body;
    const url = "https://crm.pancake.vn/api/workspaces/3354/contact/records";
    const apiKey = process.env.PANCAKE_API_KEY || "9e71b01746484e15a48f7bd2a8c99783";

    try {
      const response = await fetch(`${url}?api_key=${apiKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone_number,
          email,
          note,
        }),
      });

      const data = await response.json();
      res.status(response.status).json(data);
    } catch (error) {
      console.error("Pancake API Error:", error);
      res.status(500).json({ error: "Failed to submit to CRM" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
