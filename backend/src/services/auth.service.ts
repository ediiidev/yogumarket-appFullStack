import { findRoleByName } from "../repositories/roles.repository.js";
import { createUser } from "../repositories/users.repository.js";
import { hashPassword } from "./password.service.js";
import type { RegisterInput } from "../schemas/auth.schema.js";
import { AppError } from "../utils/app-error.js";

export class RegistrationConfigurationError extends AppError {
  constructor() {
    super("No fue posible completar el registro en este momento.", 500, false);

    this.name = "RegistrationConfigurationError";
  }
}

function isDuplicateEmailError(error: unknown): boolean {
  if (
    typeof error !== "object" ||
    error === null ||
    !("code" in error) ||
    !("constraint" in error)
  ) {
    return false;
  }

  return error.code === "23505" && error.constraint === "users_email_unique";
}

export async function registerUser(input: RegisterInput): Promise<void> {
  const clientRole = await findRoleByName("CLIENT");

  if (!clientRole) {
    throw new RegistrationConfigurationError();
  }

  const passwordHash = await hashPassword(input.password);

  try {
    await createUser({
      roleId: clientRole.id,
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      phone: input.phone,
      passwordHash,
    });
  } catch (error) {
    if (isDuplicateEmailError(error)) {
      return;
    }

    throw error;
  }
}
