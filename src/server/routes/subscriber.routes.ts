import { Hono } from "hono";
import { insertSubscriberValidator } from "../../validators/email/insert-subcriber.validator";
import { SubscriberController } from "../controllers/subscriber.controllers";
import { accessAuth } from "../middleware/auth";
import type { Bindings } from "../types/binding.type";

export const subscriberRoutes = new Hono<{ Bindings: Bindings }>().basePath(
  "/api/subscriber",
);
subscriberRoutes.use(accessAuth);
// emails.get

subscriberRoutes.post("/", insertSubscriberValidator, async (c) => {
  const data = c.req.valid("json");

  try {
    const newSubscriber = await SubscriberController.insertNewSubscriber(
      data,
      c.env,
    );

    return c.json(
      newSubscriber
        ? { data: newSubscriber }
        : { error: "Email already registered" },
      201,
    );
  } catch (error) {
    return c.json(
      {
        error:
          "Error while inserting new subscriber. Please check your email address",
      },
      500,
    );
  }
});
