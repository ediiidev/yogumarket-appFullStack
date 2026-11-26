import { beforeEach, describe, expect, it, vi } from "vitest";

import { findRoleByName } from "../../src/repositories/roles.repository.js";
import { createUser } from "../../src/repositories/users.repository.js";
import { hashPassword } from "../../src/services/password.service.js";

import {
  registerUser,
  RegistrationConfigurationError,
} from "../../src/services/auth.service.js";

vi.mock("../../src/repositories/roles.repository.js", () => ({
  findRoleByName: vi.fn(),
}));

vi.mock("../../src/repositories/users.repository.js", () => ({
  createUser: vi.fn(),
}));

vi.mock("../../src/services/password.service.js", () => ({
  hashPassword: vi.fn(),
}));

const validInput = {
  firstName: "Ana",
  lastName: "Pérez",
  email: "ana@example.com",
  phone: "04141234567",
  password: "PasswordSeguro123",
};

const clientRole = {
  id: "role-client-uuid",
  name: "CLIENT",
  description: "Customer role",
};

describe("registerUser", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(findRoleByName).mockResolvedValue(clientRole);
    vi.mocked(hashPassword).mockResolvedValue("hashed-password");
    vi.mocked(createUser).mockResolvedValue({
      id: "user-uuid",
    });
  });

  it("should register a user with the CLIENT role", async () => {
    await registerUser(validInput);

    expect(findRoleByName).toHaveBeenCalledWith("CLIENT");

    expect(hashPassword).toHaveBeenCalledWith(validInput.password);

    expect(createUser).toHaveBeenCalledWith({
      roleId: clientRole.id,
      firstName: validInput.firstName,
      lastName: validInput.lastName,
      email: validInput.email,
      phone: validInput.phone,
      passwordHash: "hashed-password",
    });
  });

  it("should throw an error when the CLIENT role does not exist", async () => {
    vi.mocked(findRoleByName).mockResolvedValue(null);

    await expect(registerUser(validInput)).rejects.toBeInstanceOf(
      RegistrationConfigurationError,
    );

    expect(hashPassword).not.toHaveBeenCalled();
    expect(createUser).not.toHaveBeenCalled();
  });

  it("should handle duplicate email errors without propagating them", async () => {
    const duplicateEmailError = Object.assign(new Error("Duplicate email"), {
      code: "23505",
      constraint: "users_email_unique",
    });

    vi.mocked(createUser).mockRejectedValue(duplicateEmailError);

    await expect(registerUser(validInput)).resolves.toBeUndefined();
  });

  it("should propagate unexpected database errors", async () => {
    const databaseError = new Error("Database unavailable");

    vi.mocked(createUser).mockRejectedValue(databaseError);

    await expect(registerUser(validInput)).rejects.toThrow(
      "Database unavailable",
    );
  });

  it("should propagate unique constraint errors from other constraints", async () => {
    const otherConstraintError = Object.assign(
      new Error("Another unique constraint failed"),
      {
        code: "23505",
        constraint: "some_other_unique_constraint",
      },
    );

    vi.mocked(createUser).mockRejectedValue(otherConstraintError);

    await expect(registerUser(validInput)).rejects.toThrow(
      "Another unique constraint failed",
    );
  });
});
