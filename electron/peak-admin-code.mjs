// PEAK FORK: the security code that unlocks Settings → Features → "Privacy & connections".
//
// This file holds only a scrambled hash of the code (scrypt with a random salt), never the code itself.
// An empty string means no code was set: the page is then view-only and nothing on it can be switched on.
//
// Do not edit by hand. Set or change the code with:
//     node scripts/peak-set-code.mjs
// then rebuild the app. Every build made after that uses the new code.
export const PEAK_ADMIN_CODE_HASH = "";
