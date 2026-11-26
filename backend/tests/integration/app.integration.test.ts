import express from "express";
import { describe, expect, it } from "vitest";
import request from "supertest";

import app from "../../src/app.js";
import { errorMiddleware } from "../../src/middlewares/error.middleware.js";

describe("GET /health", () => {
  it("should return API health status", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("OK");
    expect(response.body.message).toBe("YoguMarket API is running");
    expect(response.body.timestamp).toBeDefined();
  });
});
describe("Not found handling", () => {
  it("should return 404 for a non-existent route", async () => {
    const response = await request(app).get("/api/non-existent");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      message: "Route not found",
    });
  });
});
describe("Validation error handling", () => {
  it("should return 400 when registration data is invalid", async () => {
    const response = await request(app).post("/api/auth/register").send({
      firstName: "",
      lastName: "Prueba",
      email: "correo-invalido",
      phone: "+584121234567",
      password: "123",
    });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Validation failed");
    expect(response.body.errors).toBeInstanceOf(Array);
    expect(response.body.errors.length).toBeGreaterThan(0);
  });
});
describe("Malformed JSON handling", () => {
  it("should return 400 when request body contains invalid JSON", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .set("Content-Type", "application/json")
      .send('{"firstName":');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      success: false,
      message: "Invalid JSON payload",
    });
  });
});
describe("Payload too large handling", () => {
  it("should return 413 when request body exceeds the size limit", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        firstName: "Prueba",
        payload: "x".repeat(1024 * 1024),
      });

    expect(response.status).toBe(413);
    expect(response.body).toEqual({
      success: false,
      message: "Request payload too large",
    });
  });
});
describe("Unexpected error handling", () => {
  it("should return a generic 500 response without exposing internal details", async () => {
    const testApp = express();

    testApp.get("/test-error", (_req, _res, next) => {
      next(new Error("Sensitive internal database information"));
    });

    testApp.use(errorMiddleware);

    const response = await request(testApp).get("/test-error");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      success: false,
      message: "Internal server error",
    });

    expect(JSON.stringify(response.body)).not.toContain(
      "Sensitive internal database information",
    );
  });
});
