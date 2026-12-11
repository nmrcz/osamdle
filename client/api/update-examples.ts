import { timingSafeEqual } from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'

type ApiRequest = IncomingMessage & {
  body?: unknown
}

type ApiResponse = ServerResponse & {
  status: (code: number) => ApiResponse
  json: (data: unknown) => void
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

async function readJsonBody(req: ApiRequest): Promise<Record<string, unknown>> {
  if (isRecord(req.body)) {
    return req.body
  }
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
    })
    req.on('end', () => {
      try {
        const parsed: unknown = raw ? JSON.parse(raw) : {}
        if (!isRecord(parsed)) {
          reject(new Error('Invalid request body.'))
          return
        }
        resolve(parsed)
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const adminPassword = process.env.EXAMPLES_ADMIN_PASSWORD
  const providedPassword = req.headers['x-admin-password']

  if (!adminPassword) {
    return res.status(500).json({ error: 'Examples admin password is not configured.' })
  }

  const passwordMatches =
    typeof providedPassword === 'string' &&
    Buffer.byteLength(providedPassword) === Buffer.byteLength(adminPassword) &&
    timingSafeEqual(Buffer.from(providedPassword), Buffer.from(adminPassword))
  if (!passwordMatches) {
    return res.status(401).json({ error: 'Incorrect password.' })
  }

  const githubToken = process.env.GITHUB_TOKEN
  const repoOwner = process.env.GITHUB_OWNER
  const repoName = process.env.GITHUB_REPO
  const branch = process.env.GITHUB_BRANCH || 'main'
  const basePath = (process.env.REPO_BASE_PATH || 'client/public').replace(/^\/+|\/+$/g, '')

  if (!githubToken || !repoOwner || !repoName) {
    return res.status(500).json({ error: 'GitHub environment variables are not configured on Vercel.' })
  }

  try {
    const body = await readJsonBody(req)
    const examplesPayload = body.examplesPayload
    const newImage = body.newImage
    const isExamplesMap = (value: unknown): boolean =>
      isRecord(value) &&
      Object.values(value).every(
        (examples) =>
          Array.isArray(examples) &&
          examples.every(
            (example) =>
              isRecord(example) &&
              typeof example.photo === 'string' &&
              example.photo.length <= 2048 &&
              (example.title === undefined || (typeof example.title === 'string' && example.title.length <= 200)) &&
              (example.description === undefined ||
                (typeof example.description === 'string' && example.description.length <= 5000)) &&
              (example.id === undefined || (typeof example.id === 'string' && example.id.length <= 200))
          )
      )

    if (
      !isRecord(examplesPayload) ||
      !isExamplesMap(examplesPayload.amenity) ||
      !isExamplesMap(examplesPayload.engineered) ||
      Buffer.byteLength(JSON.stringify(examplesPayload), 'utf8') > 1024 * 1024
    ) {
      return res.status(400).json({ error: 'Invalid examples data.' })
    }

    let imageContent: string | undefined
    let imageFileName: string | undefined
    if (newImage !== undefined) {
      if (!isRecord(newImage) || typeof newImage.fileName !== 'string' || typeof newImage.base64Data !== 'string') {
        return res.status(400).json({ error: 'Invalid image upload.' })
      }

      const imageMatch = newImage.base64Data.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/)
      const expectedExtension = imageMatch?.[1] === 'jpeg' ? 'jpg' : imageMatch?.[1]
      if (
        !/^[A-Za-z0-9][A-Za-z0-9._-]{0,150}\.(jpg|png|webp)$/.test(newImage.fileName) ||
        !imageMatch ||
        !newImage.fileName.endsWith(`.${expectedExtension}`) ||
        imageMatch[2].length > 3 * 1024 * 1024 ||
        Buffer.from(imageMatch[2], 'base64').length > 2 * 1024 * 1024
      ) {
        return res.status(400).json({ error: 'Choose a JPG, PNG, or WEBP image no larger than 2 MB.' })
      }
      imageContent = imageMatch[2]
      imageFileName = newImage.fileName
    }

    const headers = {
      Authorization: `Bearer ${githubToken}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    }

    async function githubRequest<T>(
      path: string,
      method = 'GET',
      payload?: Record<string, unknown>
    ): Promise<T> {
      const response = await fetch(
        `https://api.github.com/repos/${repoOwner}/${repoName}${path}`,
        {
          method,
          headers,
          ...(payload ? { body: JSON.stringify(payload) } : {}),
        }
      )
      if (!response.ok) {
        const errorBody = await response.text()
        throw new Error(`GitHub API request failed (${response.status}): ${errorBody}`)
      }
      return await response.json() as T
    }

    const jsonPath = `${basePath}/examples.json`
    const encodedJson = Buffer.from(JSON.stringify(examplesPayload, null, 2), 'utf-8').toString('base64')
    const encodedBranch = branch.split('/').map(encodeURIComponent).join('/')
    const branchRef = await githubRequest<{ object: { sha: string } }>(
      `/git/ref/heads/${encodedBranch}`
    )
    const parentCommit = await githubRequest<{ tree: { sha: string } }>(
      `/git/commits/${branchRef.object.sha}`
    )

    const jsonBlob = await githubRequest<{ sha: string }>('/git/blobs', 'POST', {
      content: encodedJson,
      encoding: 'base64',
    })
    const treeEntries: {
      path: string
      mode: '100644'
      type: 'blob'
      sha: string
    }[] = [
      { path: jsonPath, mode: '100644', type: 'blob', sha: jsonBlob.sha },
    ]

    if (imageFileName && imageContent) {
      const imageBlob = await githubRequest<{ sha: string }>('/git/blobs', 'POST', {
        content: imageContent,
        encoding: 'base64',
      })
      treeEntries.push({
        path: `${basePath}/assets/examples/${imageFileName}`,
        mode: '100644',
        type: 'blob',
        sha: imageBlob.sha,
      })
    }

    const tree = await githubRequest<{ sha: string }>('/git/trees', 'POST', {
      base_tree: parentCommit.tree.sha,
      tree: treeEntries,
    })
    const commit = await githubRequest<{ sha: string }>('/git/commits', 'POST', {
      message: 'Update distress examples via OSAMdle editor',
      tree: tree.sha,
      parents: [branchRef.object.sha],
    })
    await githubRequest(
      `/git/refs/heads/${encodedBranch}`,
      'PATCH',
      { sha: commit.sha }
    )

    return res.status(200).json({ ok: true, commit: commit.sha })
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Unexpected server error',
    })
  }
}