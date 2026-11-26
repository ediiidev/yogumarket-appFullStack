import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Request, Response } from "express";

import { registerUser } from "../../src/services/auth.service.js";
import { registerController } from "../../src/controllers/auth.controller.js";

vi.mock("../../src/services/auth.service.js", () => ({
  registerUser: vi.fn(),
}));

const validInput = {
  firstName: "Ana",
  lastName: "Pérez",
  email: "ana@example.com",
  phone: "04141234567",
  password: "PasswordSeguro123",
};

function createResponseMock() {
  const res = {
    status: vi.fn(),
    json: vi.fn(),
  };

  res.status.mockReturnValue(res);

  return res as unknown as Response;
}

describe("registerController", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(registerUser).mockResolvedValue(undefined);
  });

  it("should return 202 when registration is successful", async () => {
    const req = {
      body: validInput,
    } as Request;

    const res = createResponseMock();

    await registerController(req, res);

    expect(res.status).toHaveBeenCalledWith(202);

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message:
        "Si los datos proporcionados son válidos, recibirás instrucciones para continuar con el registro.",
    });
  });

  it("should pass the validated input to the registration service", async () => {
    const req = {
      body: validInput,
    } as Request;

    const res = createResponseMock();

    await registerController(req, res);

    expect(registerUser).toHaveBeenCalledWith(validInput);
  });

  it("should return the same response when the email already exists", async () => {
    // El servicio absorbe la duplicidad y resuelve normalmente.
    vi.mocked(registerUser).mockResolvedValue(undefined);

    const req = {
      body: validInput,
    } as Request;

    const res = createResponseMock();

    await registerController(req, res);

    expect(res.status).toHaveBeenCalledWith(202);

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message:
        "Si los datos proporcionados son válidos, recibirás instrucciones para continuar con el registro.",
    });

    expect(res.json).not.toHaveBeenCalledWith(
      expect.objectContaining({
        message: expect.stringContaining("Duplicate email"),
      }),
    );
  });

  it("should propagate unexpected errors", async () => {
    const databaseError = new Error("Database unavailable");

    vi.mocked(registerUser).mockRejectedValue(databaseError);

    const req = {
      body: validInput,
    } as Request;

    const res = createResponseMock();

    await expect(registerController(req, res)).rejects.toThrow(
      "Database unavailable",
    );

    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });
});
