import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';

/**
 * Hash a plaintext password using bcryptjs
 * @param password The plaintext password to hash
 * @returns The hashed password
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcryptjs.genSalt(10);
  return bcryptjs.hash(password, salt);
}

/**
 * Compare a plaintext password with a hash
 * @param password The plaintext password to verify
 * @param hash The hashed password to compare against
 * @returns True if passwords match, false otherwise
 */
export async function verifyPassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return bcryptjs.compare(password, hash);
}

/**
 * Generate a JWT token
 * @param payload The payload to encode in the token
 * @returns The JWT token
 */
export function generateToken(payload: any): string {
  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.expire,
  });
}

/**
 * Format a date to ISO string
 * @param date The date to format
 * @returns ISO formatted string
 */
export function formatDate(date: Date): string {
  return new Date(date).toISOString();
}
