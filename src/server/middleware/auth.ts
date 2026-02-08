import { createMiddleware } from "hono/factory";
import { jwtVerify, createRemoteJWKSet } from "jose";

export const accessAuth = createMiddleware(async (c, next) => {
  if (c.env.ENVIRONMENT === "development") {
    await next();
  }

  if (!c.env.POLICY_AUD) {
    return c.json("Missing required audience", 403);
  }

  const token = c.req.header("cf-access-jwt-assertion");

  if (!token) {
    return c.json("Missing required CF Access JWT", 403);
  }

  try {
    const JWKS = createRemoteJWKSet(
      new URL(`${c.env.CF_ACCESS_DOMAIN}/cdn-cgi/access/certs`),
    );

    await jwtVerify(token, JWKS, {
      issuer: c.env.CF_ACCESS_DOMAIN,
      audience: c.env.POLICY_AUD,
    });

    await next();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    return c.json(`Invalid token: ${message}`, 403);
  }
});
