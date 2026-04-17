#!/usr/bin/env node
/**
 * Usage: node server/scripts/hash-password.mjs "your-plain-password"
 * Copy the printed hash into server/users.json as passwordHash.
 */
import bcrypt from 'bcrypt'

const plain = process.argv[2]
if (!plain) {
  console.error('Usage: node server/scripts/hash-password.mjs "<password>"')
  process.exit(1)
}

const hash = await bcrypt.hash(plain, 12)
console.log(hash)
