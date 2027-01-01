import type { ImageLoaderProps } from 'next/image';

const CLOUDINARY_UPLOAD_MARKER = '/image/upload/';

export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.startsWith('https://res.cloudinary.com/') || !src.includes(CLOUDINARY_UPLOAD_MARKER)) {
    return src;
  }

  const [prefix, rest] = src.split(CLOUDINARY_UPLOAD_MARKER);
  if (!rest) return src;

  // Strip redundant f_auto / q_auto segments if already present so we don't duplicate them
  const cleanedRest = rest.replace(/^(?:f_auto|q_auto(?::[a-z]+)?|w_\d+|c_[a-z]+)(?:[,/](?:f_auto|q_auto(?::[a-z]+)?|w_\d+|c_[a-z]+))*\/?/i, '');
  const qParam = quality ? `q_${quality}` : 'q_auto:good';
  const transforms = `f_auto,${qParam},w_${width},c_limit`;

  return `${prefix}${CLOUDINARY_UPLOAD_MARKER}${transforms}/${cleanedRest}`;
}
