// KINGBOT: where KingBot keeps bots, chats and settings (electron/peak-data-location.mjs).
import { describe, expect, it } from "vitest";
import { kingbotDataLocation, peakDataLocation } from "./peak-data-location.mjs";

const HOME = "C:\\Users\\Ada";
const base = { env: {}, packaged: true, platform: "win32", home: HOME };

describe("KingBot's data folder", () => {
  it("sits beside the app when it is installed on another drive", () => {
    expect(kingbotDataLocation({ ...base, exePath: "D:\\Apps\\KingBot\\KingBot.exe" })).toBe("D:\\Apps\\KingBot Data");
    expect(kingbotDataLocation({ ...base, exePath: "D:\\KingBot\\KingBot.exe" })).toBe("D:\\KingBot Data");
  });

  it("uses ~\\.kingbot for the installer's suggestion inside the user folder", () => {
    expect(kingbotDataLocation({ ...base, exePath: `${HOME}\\AppData\\Local\\Programs\\KingBot\\KingBot.exe` })).toBe(`${HOME}\\.kingbot`);
    expect(kingbotDataLocation({ ...base, exePath: "c:\\users\\ada\\AppData\\Local\\Programs\\KingBot\\KingBot.exe" })).toBe(`${HOME}\\.kingbot`);
  });

  it("never uses the original app's .openmausbot folder, even when it exists", () => {
    const exists = (target) => target === `${HOME}\\.openmausbot`;
    for (const exePath of ["D:\\Apps\\KingBot\\KingBot.exe", `${HOME}\\AppData\\Local\\Programs\\KingBot\\KingBot.exe`]) {
      expect(kingbotDataLocation({ ...base, exists, exePath })).not.toContain("openmausbot");
    }
  });

  it("leaves an explicit OMB_DATA_DIR alone, and gives development runs and other systems their own .kingbot", () => {
    const exePath = "D:\\Apps\\KingBot\\KingBot.exe";
    expect(kingbotDataLocation({ ...base, exePath, env: { OMB_DATA_DIR: "E:\\Bots" } })).toBeNull();
    expect(kingbotDataLocation({ ...base, exePath, packaged: false })).toBe(`${HOME}\\.kingbot`);
    expect(kingbotDataLocation({ ...base, exePath, platform: "darwin", home: "/Users/ada" })).toBe("/Users/ada/.kingbot");
  });

  it("a C: folder outside the user folder also gets its data beside it", () => {
    expect(kingbotDataLocation({ ...base, exePath: "C:\\Tools\\KingBot\\KingBot.exe" })).toBe("C:\\Tools\\KingBot Data");
  });

  it("keeps the old function name working", () => {
    expect(peakDataLocation).toBe(kingbotDataLocation);
  });
});
