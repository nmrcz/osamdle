import { timingSafeEqual } from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'

type ApiRequest = IncomingMessage

type ApiResponse = ServerResponse & {
  status: (code: number) => ApiResponse
  json: (data: unknown) => void
}

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const expectedPassword = process.env.EXAMPLES_ADMIN_PASSWORD
  if (!expectedPassword) {
    return res.status(500).json({ error: 'Examples admin password is not configured.' })
  }

  const providedPassword = req.headers['x-admin-password']
  const matches =
    typeof providedPassword === 'string' &&
    Buffer.byteLength(providedPassword) === Buffer.byteLength(expectedPassword) &&
    timingSafeEqual(Buffer.from(providedPassword), Buffer.from(expectedPassword))

  if (!matches) {
    return res.status(401).json({ error: 'Incorrect password.' })
  }

  return res.status(200).json({ ok: true })
}
