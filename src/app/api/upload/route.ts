import { NextRequest, NextResponse } from 'next/server'
import { createHash } from 'crypto'
import { getAdminUser } from '@/lib/admin/auth'
import { rateLimited } from '@/lib/leads'

const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME!
const API_KEY = process.env.CLOUDINARY_API_KEY!
const API_SECRET = process.env.CLOUDINARY_API_SECRET!

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

// Images go to Cloudinary's image pipeline; documents are stored as "raw" files.
// This must match the contact form's file picker (accept="image/*,.pdf,.doc,.docx,.txt,.zip").
const IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml']
const DOCUMENT_TYPES: Record<string, string> = {
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'text/plain': 'txt',
  'application/zip': 'zip',
  'application/x-zip-compressed': 'zip',
}
// Visitors may only upload to the first folder; the others are for signed-in admins.
const PUBLIC_FOLDER = 'uploads'
const ADMIN_FOLDERS = ['blog-covers', 'author-profiles']

const DOCUMENT_EXTENSIONS = ['pdf', 'doc', 'docx', 'txt', 'zip']

/** 'image' | 'raw' for a supported file, or null. Falls back to the extension when the browser sends no/generic MIME type (common for .zip/.docx on Windows). */
function resourceTypeFor(file: File): 'image' | 'raw' | null {
  if (IMAGE_TYPES.includes(file.type)) return 'image'
  if (file.type in DOCUMENT_TYPES) return 'raw'
  const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
  const generic = file.type === '' || file.type === 'application/octet-stream'
  return generic && DOCUMENT_EXTENSIONS.includes(ext) ? 'raw' : null
}

/**
 * Generate a Cloudinary signed upload signature.
 * SHA1( param1=value1&param2=value2&...&api_secret )
 * Params must be sorted alphabetically, excluding file/api_key/resource_type.
 */
function generateSignature(params: Record<string, string>): string {
  const sorted = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&')
  return createHash('sha1').update(sorted + API_SECRET).digest('hex')
}

export async function POST(request: NextRequest) {
  try {
    // Early check for missing env vars
    if (!CLOUD_NAME || !API_KEY || !API_SECRET) {
      const missing = [
        !CLOUD_NAME && 'CLOUDINARY_CLOUD_NAME',
        !API_KEY && 'CLOUDINARY_API_KEY',
        !API_SECRET && 'CLOUDINARY_API_SECRET',
      ].filter(Boolean).join(', ')
      console.error(`[upload] Missing env vars: ${missing}`)
      return NextResponse.json({ message: 'Uploads are not available right now.' }, { status: 500 })
    }

    // Public endpoint that stores files in our Cloudinary account — cap per-visitor volume
    if (rateLimited(request, 'upload', 20)) {
      return NextResponse.json({ message: 'Too many uploads. Please try again in a few minutes.' }, { status: 429 })
    }

    // Refuse oversized requests before reading them into memory (the extra 1MB
    // covers the rest of the form); the exact file size is checked below.
    if (Number(request.headers.get('content-length')) > MAX_FILE_SIZE + 1024 * 1024) {
      return NextResponse.json({ message: 'File too large. Max is 10MB.' }, { status: 413 })
    }

    const formData = await request.formData()
    const file = formData.get('file')
    const folder = (formData.get('folder') as string) || PUBLIC_FOLDER

    if (folder !== PUBLIC_FOLDER && !(ADMIN_FOLDERS.includes(folder) && (await getAdminUser()))) {
      return NextResponse.json({ message: 'Uploads to this folder are not allowed.' }, { status: 403 })
    }
    if (!(file instanceof File)) {
      return NextResponse.json({ message: 'No file provided' }, { status: 400 })
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { message: `File too large: ${(file.size / 1024 / 1024).toFixed(1)}MB. Max is 10MB.` },
        { status: 400 }
      )
    }
    const resourceType = resourceTypeFor(file)
    if (!resourceType) {
      return NextResponse.json(
        { message: `"${file.name}" isn't a supported file type. Use JPEG, PNG, GIF, WebP, SVG, PDF, DOC, DOCX, TXT or ZIP.` },
        { status: 400 }
      )
    }

    // Build signed params
    const timestamp = String(Math.floor(Date.now() / 1000))
    const params: Record<string, string> = { folder, timestamp }
    const signature = generateSignature(params)

    // Build multipart form for Cloudinary REST API
    const cloudForm = new FormData()
    cloudForm.append('file', file)
    cloudForm.append('api_key', API_KEY)
    cloudForm.append('timestamp', timestamp)
    cloudForm.append('folder', folder)
    cloudForm.append('signature', signature)

    console.log(`[upload] Uploading "${file.name}" (${file.type}, ${(file.size / 1024).toFixed(0)}KB) → Cloudinary/${folder}`)

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`,
      { method: 'POST', body: cloudForm }
    )

    const result = await res.json()

    if (!res.ok) {
      const msg = result?.error?.message || `Cloudinary error (HTTP ${res.status})`
      console.error('[upload] Cloudinary rejected:', msg)
      return NextResponse.json({ message: 'Upload failed. Please try again.' }, { status: 500 })
    }

    console.log(`[upload] ✓ Done: ${result.secure_url}`)

    return NextResponse.json({
      message: 'Uploaded successfully',
      file: {
        url: result.secure_url,
        publicId: result.public_id,
        // raw uploads (pdf/doc/zip…) have no `format` in Cloudinary's response
        format: result.format ?? file.name.split('.').pop()?.toLowerCase() ?? '',
        size: result.bytes,
        width: result.width,
        height: result.height,
        name: file.name,
        type: file.type,
      },
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('[upload] Unhandled error:', message)
    return NextResponse.json({ message: 'Upload failed. Please try again.' }, { status: 500 })
  }
}
