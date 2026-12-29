import { encode } from './base64.js';

/** Converts a url to base 64. Useful for example, uploading/creating server emojis. */
export async function urlToBase64(url: string): Promise<string> {
  const response = await fetch(url);

  if (!response.ok) throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);

  const imageStr = encode(await response.arrayBuffer());
  const contentType = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  const { pathname } = new URL(url);
  // Prefer the type the server reports, as a url does not need to have a file extension
  const type = contentType?.startsWith('image/') ? contentType : `image/${pathname.substring(pathname.lastIndexOf('.') + 1)}`;

  return `data:${type};base64,${imageStr}`;
}
