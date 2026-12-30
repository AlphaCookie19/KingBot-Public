; KINGBOT: extra installer steps. electron-builder picks this file up by itself (nsis.include defaults to
; build/installer.nsh).
!macro customInstall
  ; Windows' Installed apps list: "KingBot", our own version and our name. KINGBOT_VERSION comes from
  ; scripts/peak-electron-builder.mjs (pnpm package:win), read from src/lib/peak-version.ts.
  WriteRegStr SHELL_CONTEXT "${UNINSTALL_REGISTRY_KEY}" "DisplayName" "KingBot"
  WriteRegStr SHELL_CONTEXT "${UNINSTALL_REGISTRY_KEY}" "DisplayVersion" "$%PEAK_VERSION%"
  WriteRegStr SHELL_CONTEXT "${UNINSTALL_REGISTRY_KEY}" "Publisher" "AlphaCookie19"
!macroend
