#!/usr/bin/env node
/**
 * Generate hash password untuk ADMIN_PASSWORD_HASH.
 *
 * Pakai:  npm run hash-password -- "passwordku"
 */
import { randomBytes, scryptSync } from "node:crypto";

const password = process.argv[2];

if (!password) {
  console.error('Pakai: npm run hash-password -- "passwordku"');
  process.exit(1);
}

const salt = randomBytes(16).toString("hex");
const derived = scryptSync(password, salt, 64).toString("hex");

console.log("\nSalin baris ini ke .env.local:\n");
console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt}:${derived}\n`);
