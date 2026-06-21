// src/services/Identities/core/password.ts

import argon2 from "@node-rs/argon2";
import crypto from "crypto";

// @node-rs/argon2 Algorithm enum: 0 = Argon2d, 1 = Argon2i, 2 = Argon2id
const ARGON2_ID = 2;

const OPTIONS = {
  algorithm: ARGON2_ID,
  memoryCost: 65536,
  timeCost: 3,
  parallelism: 4,
};

export const hashPassword = async (password: string): Promise<string> =>
  argon2.hash(password, OPTIONS);

export const verifyPassword = async (password: string, hashed: string): Promise<boolean> =>
  argon2.verify(hashed, password);

export const generatePassword = (size: number = 6) => crypto.randomBytes(size).toString("hex");
