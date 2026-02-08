import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const DeviceEnum = z.enum(["mobile", "desktop"]);

export const insertSubscriberSchema = z.object({
  email: z.email({ pattern: z.regexes.html5Email }),
  device: DeviceEnum,
});

export const insertSubscriberValidator = zValidator(
  "json",
  insertSubscriberSchema,
  (result, c) => {
    if (!result.success)
      return c.json({
        error: result.error.issues.map((issue) => issue.message),
      });
  },
);
