#!/usr/bin/env node
// PEAK FORK: sets the security code that unlocks Settings → Features → "Privacy & connections".
//
//   node scripts/peak-set-code.mjs           asks for the code twice (typing is hidden), then saves its hash
//   node scripts/peak-set-code.mjs --clear   removes the code: the page becomes view-only
//
// Only a scrambled hash (scrypt) is written, to electron/peak-admin-code.mjs. The code itself is never saved anywhere.
// Rebuild the app afterwards: the code is part of the build. Keep the code somewhere safe (a password manager).
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { hashAdminCode, verifyAdminCode } from "../electron/peak-privacy.mjs";

const TARGET = fileURLToPath(new URL("../electron/peak-admin-code.mjs", import.meta.url));
const MIN_LENGTH = 6;

function fileWith(hash) {
  return `// PEAK FORK: the security code that unlocks Settings → Features → "Privacy & connections".
//
// This file holds only a scrambled hash of the code (scrypt with a random salt), never the code itself.
// An empty string means no code was set: the page is then view-only and nothing on it can be switched on.
//
// Do not edit by hand. Set or change the code with:
//     node scripts/peak-set-code.mjs
// then rebuild the app. Every build made after that uses the new code.
export const PEAK_ADMIN_CODE_HASH = ${JSON.stringify(hash)};
`;
}

/** Reads one line from the terminal without showing what is typed. */
function askHidden(question) {
  return new Promise((resolve, reject) => {
    const input = process.stdin;
    if (!input.isTTY) {
      reject(new Error("Run this in a terminal window so the code can be typed without showing it."));
      return;
    }
    process.stdout.write(question);
    let value = "";
    input.setRawMode(true);
    input.resume();
    input.setEncoding("utf8");
    const done = (result, error) => {
      input.setRawMode(false);
      input.pause();
      input.removeListener("data", onData);
      process.stdout.write("\n");
      if (error) reject(error);
      else resolve(result);
    };
    const onData = (chunk) => {
      for (const char of chunk) {
        if (char === "\r" || char === "\n") return done(value);
        if (char === "\u0003") return done(null, new Error("Cancelled."));
        if (char === "\u007f" || char === "\b") value = value.slice(0, -1);
        else value += char;
      }
    };
    input.on("data", onData);
  });
}

async function main() {
  if (process.argv.includes("--clear")) {
    writeFileSync(TARGET, fileWith(""));
    console.log("Security code removed. Rebuild the app; the Privacy & connections page will be view-only.");
    return;
  }
  const first = await askHidden(`New security code (at least ${MIN_LENGTH} characters): `);
  if (first.length < MIN_LENGTH) throw new Error(`The code must be at least ${MIN_LENGTH} characters.`);
  const second = await askHidden("Type it again: ");
  if (first !== second) throw new Error("The two codes don't match. Nothing was changed.");
  const hash = hashAdminCode(first);
  if (!verifyAdminCode(first, hash)) throw new Error("Could not check the new code. Nothing was changed.");
  writeFileSync(TARGET, fileWith(hash));
  console.log("Security code saved (as a hash) in electron/peak-admin-code.mjs. Rebuild the app to use it.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
