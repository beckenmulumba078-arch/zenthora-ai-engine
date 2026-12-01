import { Hono } from "hono";

type Bindings = {
  DB: any;
};

const app = new Hono<{ Bindings: Bindings }>();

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

app.post("/api/contact", async (c) => {
  try {
    const { name, email, message } = await c.req.json();

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return c.json({
        success: false,
        message: "Veuillez remplir tous les champs."
      }, 400);
    }

    await c.env.DB.prepare(
      "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)"
    ).bind(
      name.trim(),
      email.trim(),
      message.trim()
    ).run();

    return c.json({
      success: true,
      message: "Votre message a bien été enregistré."
    });

  } catch (error) {
    return c.json({
      success: false,
      message: "Impossible d'enregistrer votre message."
    }, 500);
  }
});

export default app;
