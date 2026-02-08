import { Hono } from "hono";
import { accessAuth } from "./middleware/auth";
import { subscriberRoutes } from "./routes/subscriber.routes";
import type { Bindings } from "./types/binding.type";

const app = new Hono<{ Bindings: Bindings }>();

app.use(accessAuth).get("/api/health", (c) => c.json("Healthy!🔥"));
app.route("/", subscriberRoutes);

export default app;
