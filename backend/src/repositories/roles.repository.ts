import { pool } from "../config/database.js";

export type Role = {
  id: string;
  name: string;
  description: string | null;
};

export async function findAllRoles(): Promise<Role[]> {
  const result = await pool.query<Role>(`
    SELECT id, name, description
    FROM roles
    ORDER BY name;
  `);

  return result.rows;
}
// Buscar un rol por nombre
export async function findRoleByName(name: string): Promise<Role | null> {
  const result = await pool.query<Role>(
    `
      SELECT id, name, description
      FROM roles
      WHERE name = $1
      LIMIT 1;
    `,
    [name],
  );

  return result.rows[0] ?? null;
}
