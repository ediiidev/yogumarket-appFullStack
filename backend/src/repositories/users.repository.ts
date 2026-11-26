import { pool } from "../config/database.js";

export type CreateUserInput = {
  roleId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passwordHash: string;
};

export type CreatedUser = {
  id: string;
};

export async function createUser(user: CreateUserInput): Promise<CreatedUser> {
  const result = await pool.query<CreatedUser>(
    `
      INSERT INTO users (
        role_id,
        first_name,
        last_name,
        email,
        phone,
        password_hash
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id;
    `,
    [
      user.roleId,
      user.firstName,
      user.lastName,
      user.email,
      user.phone,
      user.passwordHash,
    ],
  );

  const createdUser = result.rows[0];

  if (!createdUser) {
    throw new Error("User creation returned no result");
  }

  return createdUser;
}
