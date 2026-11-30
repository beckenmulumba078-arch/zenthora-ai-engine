import { Hono } from "hono";

const app = new Hono();

app.get("/api/", (c) => {
  return c.json({
    name: "ZENTHORA AI",
    status: "online",
    message: "Welcome to ZENTHORA AI Engine"
  });
});

app.get("/api/health", (c) => {
  return c.json({
    status: "success",
    service: "ZENTHORA AI"
  });
});

export default app;
