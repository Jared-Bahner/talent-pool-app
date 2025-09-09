export type UploadResult = { url: string };

export async function uploadFile(_file: Blob): Promise<UploadResult> {
  // Placeholder: wire to UploadThing or S3
  return { url: 'https://example-cdn.com/file' };
}




