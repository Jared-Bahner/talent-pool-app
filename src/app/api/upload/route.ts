// Placeholder upload endpoint to be replaced with UploadThing/S3 integration
import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ ok: true, url: 'https://example-cdn.com/file' });
}




