function getOptionalServerEnvironmentVariable(name: string) {
  const value = process.env[name]

  if (value !== undefined && value.trim() === '') {
    throw new Error(`${name} must not be empty when set`)
  }

  return value
}

export function getServerConfig() {
  return {
    appName: getOptionalServerEnvironmentVariable('APP_NAME') ?? 'Next.js + TypeScript Template',
  }
}
