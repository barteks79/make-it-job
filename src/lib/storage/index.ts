import 'server-only';

import path from 'node:path';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  NotFound,
  S3Client
} from '@aws-sdk/client-s3';
import { createPresignedPost } from '@aws-sdk/s3-presigned-post';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

import { env } from '@/env';
import { UPLOAD_RULES, type UploadKind } from '@/config/uploads';

const UPLOAD_URL_LIFETIME = 5 * 60; // in seconds
const DOWNLOAD_URL_LIFETIME = 5 * 60; // in seconds

const { AWS_ENDPOINT_URL_S3, AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = env;

const client = new S3Client({
  endpoint: AWS_ENDPOINT_URL_S3,
  region: AWS_REGION,
  credentials:
    AWS_ACCESS_KEY_ID && AWS_SECRET_ACCESS_KEY
      ? { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY }
      : undefined,
  forcePathStyle: true, // the only addressing style supported by Neon
  requestChecksumCalculation: 'WHEN_REQUIRED'
});

export type FileUpload = { key: string; url: string; fields: Record<string, string> };

// Lets the browser send one file straight to the storage, which checks its size and type
export async function createFileUpload(
  kind: UploadKind,
  userId: string,
  fileName: string
): Promise<FileUpload | null> {
  const { bucket, contentTypes, maxStoredSize } = UPLOAD_RULES[kind];

  const extension = path.extname(fileName).toLowerCase();
  if (!Object.hasOwn(contentTypes, extension)) return null;

  const key = `${getUserFolder(kind, userId)}${crypto.randomUUID()}${extension}`;
  const { url, fields } = await createPresignedPost(client, {
    Bucket: bucket,
    Key: key,
    Fields: { 'Content-Type': contentTypes[extension] },
    Conditions: [['content-length-range', 1, maxStoredSize]],
    Expires: UPLOAD_URL_LIFETIME
  });

  return { key, url, fields };
}

// Keys have the id of the user who uploaded the file
const getUserFolder = (kind: UploadKind, userId: string) =>
  `${UPLOAD_RULES[kind].folder}${userId}/`;

export function isFileOwner(kind: UploadKind, key: string, userId: string) {
  return key.startsWith(getUserFolder(kind, userId)) && !key.includes('..');
}

export async function getFileExists(kind: UploadKind, key: string) {
  try {
    await client.send(new HeadObjectCommand({ Bucket: UPLOAD_RULES[kind].bucket, Key: key }));
    return true;
  } catch (error) {
    if (error instanceof NotFound) return false;
    throw error;
  }
}

// Failing to delete leaves an unused file behind, so it does not break the user's action
export async function deleteFile(kind: UploadKind, key: string, userId: string) {
  if (!isFileOwner(kind, key, userId)) return;

  try {
    await client.send(new DeleteObjectCommand({ Bucket: UPLOAD_RULES[kind].bucket, Key: key }));
  } catch (error) {
    console.error(`Failed to delete a file from the storage: ${key}`, error);
  }
}

export async function getUserFiles(kind: UploadKind, userId: string) {
  const { Contents = [] } = await client.send(
    new ListObjectsV2Command({
      Bucket: UPLOAD_RULES[kind].bucket,
      Prefix: getUserFolder(kind, userId)
    })
  );

  return Contents.flatMap(({ Key, LastModified }) =>
    Key && LastModified ? [{ key: Key, uploadedAt: LastModified }] : []
  );
}

// Deletes everything the user has uploaded, also files that were never saved in the profile
export async function deleteUserFiles(userId: string) {
  const kinds = Object.keys(UPLOAD_RULES) as UploadKind[];

  await Promise.all(
    kinds.map(async kind => {
      try {
        const files = await getUserFiles(kind, userId);
        await Promise.all(files.map(({ key }) => deleteFile(kind, key, userId)));
      } catch (error) {
        console.error(`Failed to list ${kind} files of a deleted user: ${userId}`, error);
      }
    })
  );
}

export async function getDownloadUrl(kind: UploadKind, key: string, fileName: string) {
  // encodeURIComponent leaves these characters, but the header does not allow them
  const encodedName = encodeURIComponent(fileName).replace(
    /['()*]/g,
    char => `%${char.charCodeAt(0).toString(16).toUpperCase()}`
  );

  const command = new GetObjectCommand({
    Bucket: UPLOAD_RULES[kind].bucket,
    Key: key,
    ResponseContentDisposition: `inline; filename*=UTF-8''${encodedName}`
  });

  return getSignedUrl(client, command, { expiresIn: DOWNLOAD_URL_LIFETIME });
}
