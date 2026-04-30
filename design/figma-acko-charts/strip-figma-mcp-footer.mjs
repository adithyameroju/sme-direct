#!/usr/bin/env node
/**
 * Reads stdin (Figma MCP get_design_context text output) and prints TSX
 * with the trailing "SUPER CRITICAL" conversion block removed.
 */
import fs from "node:fs";

const input = fs.readFileSync(0, "utf8");
const marker = /\}\s*SUPER CRITICAL:/;
const match = input.match(marker);
const out = match ? input.slice(0, match.index + 1) : input;
process.stdout.write(out);
