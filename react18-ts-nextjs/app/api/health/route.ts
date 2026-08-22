import { getServerConfig } from '@/lib/env'

export function GET() {
  return Response.json({
    status: 'ok',
    appName: getServerConfig().appName,
  })
}
