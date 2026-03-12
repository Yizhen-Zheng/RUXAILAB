export function requiresEmailVerification() {
  return process.env.VUE_APP_USE_EMULATORS !== 'true'
}

export function isEmulatorAuthMode() {
  return process.env.VUE_APP_USE_EMULATORS === 'true'
}
