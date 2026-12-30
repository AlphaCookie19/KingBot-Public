import assert from "node:assert/strict";
import { test } from "node:test";
import { peakAboutOptions } from "./peak-about.mjs";

test("About shows KingBot's version when the build wrote one", () => {
  const options = peakAboutOptions({ version: "0.1.186", peakVersion: "1.0.6" });
  assert.equal(options.applicationName, "KingBot");
  assert.equal(options.applicationVersion, "1.0.6");
  assert.match(options.credits, /based on OpenMausBot 0\.1\.186/);
});

test("development builds keep the default About box", () => {
  assert.equal(peakAboutOptions({ version: "0.1.186" }), null);
  assert.equal(peakAboutOptions(null), null);
});
