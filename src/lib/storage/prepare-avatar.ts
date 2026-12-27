const AVATAR_SIZE = 512; // in pixels, pictures are shown at up to 80 px on dense screens
const QUALITY = 0.85;

// Cuts out the middle square, the part that is shown, and makes it small. Every download of a picture
// counts towards the transfer limit of the storage, and photos from a phone have several megabytes
export async function prepareAvatar(file: File): Promise<File> {
  const picture = await createImageBitmap(file);

  try {
    const side = Math.min(picture.width, picture.height);
    const size = Math.min(side, AVATAR_SIZE);

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;

    const context = canvas.getContext('2d');
    if (!context) throw new Error('The picture could not be resized');

    context.imageSmoothingQuality = 'high';
    context.drawImage(
      picture,
      (picture.width - side) / 2,
      (picture.height - side) / 2,
      side,
      side,
      0,
      0,
      size,
      size
    );

    const blob = await createBlob(canvas, file.type);
    if (blob.size >= file.size) return file;

    const extension = blob.type.replace('image/', '.').replace('.jpeg', '.jpg');
    return new File([blob], `avatar${extension}`, { type: blob.type });
  } finally {
    picture.close();
  }
}

// Safari can't save WebP and gives a PNG instead, which is large for photos, so they become JPG there
async function createBlob(canvas: HTMLCanvasElement, originalType: string) {
  const blob = await toBlob(canvas, 'image/webp');
  return blob.type !== 'image/webp' && originalType === 'image/jpeg'
    ? toBlob(canvas, 'image/jpeg')
    : blob;
}

const toBlob = (canvas: HTMLCanvasElement, type: string) =>
  new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      blob => (blob ? resolve(blob) : reject(new Error('The picture could not be saved'))),
      type,
      QUALITY
    )
  );
