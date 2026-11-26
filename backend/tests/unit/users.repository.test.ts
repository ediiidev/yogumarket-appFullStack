import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../src/config/database.js", () => ({
  pool: {
    query: vi.fn(),
  },
}));

import { pool } from "../../src/config/database.js";
import { createUser } from "../../src/repositories/users.repository.js";

describe("createUser", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should create a user and return its ID", async () => {
    const user = {
      roleId: "role-client-id",
      firstName: "María",
      lastName: "González",
      email: "maria@example.com",
      phone: "+584121234567",
      passwordHash: "$2b$12$exampleHash",
    };

    const expectedResult = {
      id: "user-123",
    };

    vi.mocked(pool.query).mockResolvedValue({
      rows: [expectedResult],
    } as never);

    const result = await createUser(user);

    expect(result).toEqual(expectedResult);

    expect(pool.query).toHaveBeenCalledOnce();

    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining("INSERT INTO users"),
      [
        user.roleId,
        user.firstName,
        user.lastName,
        user.email,
        user.phone,
        user.passwordHash,
      ],
    );
  });

  it("should throw an error if no user ID is returned", async () => {
    vi.mocked(pool.query).mockResolvedValue({
      rows: [],
    } as never);

    const user = {
      roleId: "role-client-id",
      firstName: "María",
      lastName: "González",
      email: "maria@example.com",
      phone: "+584121234567",
      passwordHash: "$2b$12$exampleHash",
    };

    await expect(createUser(user)).rejects.toThrow(
      "User creation returned no result",
    );
  });
});
