import type { FileUpload } from '@/lib/storage';

// XMLHttpRequest is used, because fetch does not report the upload progress
export const sendFile = (
  { url, fields }: FileUpload,
  file: File,
  onProgress: (progress: number) => void
) =>
  new Promise<void>((resolve, reject) => {
    const body = new FormData();
    Object.entries(fields).forEach(([name, value]) => body.append(name, value));
    body.append('file', file); // the storage ignores fields placed after the file

    const request = new XMLHttpRequest();
    request.upload.onprogress = ({ loaded, total }) => onProgress((loaded / total) * 100);
    request.onload = () =>
      request.status >= 200 && request.status < 300
        ? resolve()
        : reject(new Error(`Storage rejected the file with status ${request.status}`));
    request.onerror = () => reject(new Error('Storage could not be reached'));

    request.open('POST', url);
    request.send(body);
  });
