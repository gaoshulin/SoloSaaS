import "server-only";

import { randomBytes, scryptSync, timingSafeEqual } from "crypto";

const HASH_KEY_LENGTH = 64;

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, HASH_KEY_LENGTH).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, hashHex] = storedHash.split(":");
  if (!salt || !hashHex) return false;

  const calculatedHash = scryptSync(password, salt, HASH_KEY_LENGTH);
  const storedHashBuffer = Buffer.from(hashHex, "hex");
  if (calculatedHash.length !== storedHashBuffer.length) return false;

  return timingSafeEqual(calculatedHash, storedHashBuffer);
}
