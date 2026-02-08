import { it, expect, mock, beforeEach } from "bun:test";
import { getTestDb } from "../../../../test/get-test-db";
import { reset } from "drizzle-seed";
import * as schema from "../../db/schema";
import app from "../..";

const MOCK_ENV = { ENVIRONMENT: "development" };

mock.module("../db.ts", () => {
  return {
    getDb: () => getTestDb(),
  };
});

beforeEach(async () => {
  const db = getTestDb();
  await reset(db, schema);
});

it("insert a new subscriber into the database through subscriber route", async () => {
  const newSub: schema.NewSubscriber = {
    email: "test@test.com",
    device: "desktop",
  };
  const response = await app.request(
    "/api/subscriber",
    {
      method: "POST",
      headers: new Headers({ "Content-Type": "application/json" }),
      body: JSON.stringify(newSub),
    },
    MOCK_ENV,
  );

  const body = await response.json();

  expect(body.data).toBeTrue();
  expect(body.error).toBeEmpty();
});

it("throws an error when inserting a subscriber data with duplicate email through subscriber route", async () => {
  const newSub: schema.NewSubscriber = {
    email: "test@test.com",
    device: "desktop",
  };
  const response = await app.request(
    "/api/subscriber",
    {
      method: "POST",
      headers: new Headers({ "Content-Type": "application/json" }),
      body: JSON.stringify(newSub),
    },
    MOCK_ENV,
  );

  const duplicateResponse = await app.request(
    "/api/subscriber",
    {
      method: "POST",
      headers: new Headers({ "Content-Type": "application/json" }),
      body: JSON.stringify(newSub),
    },
    MOCK_ENV,
  );

  const body = await duplicateResponse.json();

  expect(body.error).toBeDefined();
  expect(body.data).toBeUndefined();
});

it("throws an error when trying to insert a subscriber data withs invalid email through subscriber route", async () => {
  const newSub: schema.NewSubscriber = {
    email: "test@test",
    device: "desktop",
  };
  const response = await app.request(
    "/api/subscriber",
    {
      method: "POST",
      headers: new Headers({ "Content-Type": "application/json" }),
      body: JSON.stringify(newSub),
    },
    MOCK_ENV,
  );

  const body = await response.json();

  expect(body.error).toBeDefined();
  expect(body.data).toBeUndefined();
});

it("throws an error when trying to insert subscriber data without device through subscriber route", async () => {
  const newSub: schema.NewSubscriber = {
    email: "test@test.com",
  };
  const response = await app.request(
    "/api/subscriber",
    {
      method: "POST",
      headers: new Headers({ "Content-Type": "application/json" }),
      body: JSON.stringify(newSub),
    },
    MOCK_ENV,
  );

  const body = await response.json();

  expect(body.error).toBeDefined();
  expect(body.data).toBeUndefined();
});
