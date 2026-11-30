import { describe, expect, it } from "vitest";
import {
  validatePassword,
  validateRegisterForm,
} from "../../services/auth-validation.service";
import type { RegisterRequest } from "../../types/auth.types";

const validForm: RegisterRequest = {
  firstName: "Ada",
  lastName: "Lovelace",
  email: "ada@example.com",
  phone: "1234567890",
  password: "x".repeat(12),
};

describe("validatePassword", () => {
  it("accepts a password with exactly 12 characters", () => {
    expect(validatePassword("x".repeat(12))).toBeNull();
  });

  it("rejects a password with fewer than 12 characters", () => {
    expect(validatePassword("x".repeat(11))).toBe(
      "La contraseña debe tener al menos 12 caracteres.",
    );
  });

  it("accepts 36 ñ characters, which equal 72 UTF-8 bytes", () => {
    expect(validatePassword("ñ".repeat(36))).toBeNull();
  });

  it("rejects 37 ñ characters, which exceed 72 UTF-8 bytes", () => {
    expect(validatePassword("ñ".repeat(37))).toBe(
      "La contraseña no debe superar los 72 bytes.",
    );
  });

  it("accepts exactly 72 ASCII bytes", () => {
    expect(validatePassword("x".repeat(72))).toBeNull();
  });

  it("rejects 73 ASCII bytes", () => {
    expect(validatePassword("x".repeat(73))).toBe(
      "La contraseña no debe superar los 72 bytes.",
    );
  });
});

describe("validateRegisterForm", () => {
  it("returns an empty object when every field is valid", () => {
    expect(validateRegisterForm(validForm)).toEqual({});
  });

  it("treats fields containing only whitespace as empty", () => {
    expect(
      validateRegisterForm({
        ...validForm,
        firstName: "  ",
        lastName: "\t",
        email: " \n ",
        phone: "   ",
      }),
    ).toEqual({
      firstName: "El nombre es obligatorio.",
      lastName: "El apellido es obligatorio.",
      email: "El correo electrónico es obligatorio.",
      phone: "El teléfono es obligatorio.",
    });
  });

  it("accepts fields at their maximum lengths", () => {
    expect(
      validateRegisterForm({
        ...validForm,
        firstName: "N".repeat(100),
        lastName: "A".repeat(100),
        email: `${"a".repeat(250)}@b.co`,
        phone: "1".repeat(30),
      }),
    ).toEqual({});
  });

  it.each([
    [
      "firstName",
      "N".repeat(101),
      "El nombre no puede superar los 100 caracteres.",
    ],
    [
      "lastName",
      "A".repeat(101),
      "El apellido no puede superar los 100 caracteres.",
    ],
    [
      "email",
      `${"a".repeat(251)}@b.co`,
      "El correo no puede superar los 255 caracteres.",
    ],
    ["phone", "1".repeat(31), "El teléfono no puede superar los 30 caracteres."],
  ] as Array<[keyof RegisterRequest, string, string]>)(
    "rejects an overlong %s",
    (field, value, expectedError) => {
      expect(
        validateRegisterForm({ ...validForm, [field]: value }),
      ).toHaveProperty(field, expectedError);
    },
  );

  it("rejects an email with an invalid format", () => {
    expect(
      validateRegisterForm({ ...validForm, email: "invalid-email" }).email,
    ).toBe("Introduce un correo electrónico válido.");
  });

  it("reuses validatePassword for the password field", () => {
    expect(
      validateRegisterForm({
        ...validForm,
        password: "x".repeat(11),
      }).password,
    ).toBe("La contraseña debe tener al menos 12 caracteres.");
  });

  it("rejects a password exceeding 72 UTF-8 bytes", () => {
    expect(
      validateRegisterForm({
        ...validForm,
        password: "ñ".repeat(37),
      }).password,
    ).toBe("La contraseña no debe superar los 72 bytes.");
  });
});
