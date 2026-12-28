const MAX_SIDE = 512; // in pixels, pictures are shown at up to 80 px on dense screens
const QUALITY = 0.85;

type Area = { x: number; y: number; width: number; height: number };

// Cuts out the middle square, the part that is shown, and makes it small. Every download of a picture
// counts towards the transfer limit of the storage, and photos from a phone have several megabytes
export const prepareAvatar = (file: File) =>
  resizeImage(file, ({ width, height }) => {
    const side = Math.min(width, height);
    return { x: (width - side) / 2, y: (height - side) / 2, width: side, height: side };
  });

// Logos are often wide, so nothing is cut off
export const prepareLogo = (file: File) =>
  resizeImage(file, ({ width, height }) => ({ x: 0, y: 0, width, height }));

async function resizeImage(file: File, getArea: (picture: ImageBitmap) => Area): Promise<File> {
  const picture = await createImageBitmap(file);

  try {
    const { x, y, width, height } = getArea(picture);
    const scale = Math.min(1, MAX_SIDE / Math.max(width, height));

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));

    const context = canvas.getContext('2d');
    if (!context) throw new Error('The picture could not be resized');

    context.imageSmoothingQuality = 'high';
    context.drawImage(picture, x, y, width, height, 0, 0, canvas.width, canvas.height);

    const blob = await createBlob(canvas, file.type);
    if (blob.size >= file.size) return file;

    const extension = blob.type.replace('image/', '.').replace('.jpeg', '.jpg');
    return new File([blob], `picture${extension}`, { type: blob.type });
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
