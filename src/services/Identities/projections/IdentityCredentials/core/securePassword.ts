// src/services/identities/projections/

import argon2 from "argon2";

const ARGON2_OPTIONS = {
  type: argon2.argon2id,
  memoryCost: 65536,
  timeCost: 3,
  parallelism: 4,
};

export const hashPassword = async (password: string) =>
  argon2.hash(password, ARGON2_OPTIONS);

export const verifyPassword = async (password: string, hashed: string) => {
  try {
    const isAuthenticated = await argon2.verify(hashed, password);

    return {
      isAuthenticated,
    }
  } catch (error) {
    return {
      isAuthenticated: false,
    };
  }
};
