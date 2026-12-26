'use client';

import { useState } from 'react';
import { useFileUpload, formatBytes } from '@/hooks/use-file-upload';
import { createUpload } from '../_actions/create-upload';
import { sendFile } from '@/lib/storage/send-file';

import { CheckCircle } from 'lucide-react';
import { Card, CardContent, CardAction } from '@/components/ui/card';
import { Empty, EmptyContent, EmptyDescription, EmptyTitle } from '@/components/ui/empty';
import { Button } from '@/components/ui/button';

import { UPLOAD_RULES, type UploadKind } from '@/config/uploads';

type FileUploaderProps = {
  kind: UploadKind;
  label: string; // e.g. "resume"
  hint: string;
  savedFile: { name: string; href?: string; isRemovable: boolean } | null;
  renderThumbnail: (preview?: string) => React.ReactNode;
  onSave: (key: string, file: File) => Promise<void>;
  onRemove: () => Promise<void>;
};

type Upload = { file: File; preview?: string; progress: number };

export function FileUploader({
  kind,
  label,
  hint,
  savedFile,
  renderThumbnail,
  onSave,
  onRemove
}: FileUploaderProps) {
  const [upload, setUpload] = useState<Upload | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { contentTypes, maxSize } = UPLOAD_RULES[kind];

  const uploadFile = async (file: File, preview?: string) => {
    setError(null);
    setUpload({ file, preview, progress: 0 });

    try {
      const target = await createUpload({ kind, fileName: file.name });
      if (!target) throw new Error('File type is not supported');

      await sendFile(target, file, progress => setUpload({ file, preview, progress }));
      await onSave(target.key, file);
    } catch (err) {
      console.error(err);
      setError(`Your ${label} could not be saved. Please try again.`);
    } finally {
      setUpload(null);
      if (preview) URL.revokeObjectURL(preview);
    }
  };

  const [
    { errors },
    {
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      openFileDialog,
      getInputProps
    }
  ] = useFileUpload({
    maxSize,
    accept: Object.keys(contentTypes).join(','),
    onFilesAdded: ([{ file, preview }]) => {
      if (file instanceof File) uploadFile(file, preview);
    },
    onError: () => setError(null) // the hook has a newer message to show
  });

  const handleRemove = async () => {
    setError(null);
    setIsRemoving(true);

    try {
      await onRemove();
    } catch (err) {
      console.error(err);
      setError(`Your ${label} could not be removed. Please try again.`);
    } finally {
      setIsRemoving(false);
    }
  };

  const messages = error ? [error] : errors;

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={upload ? event => event.preventDefault() : handleDrop}
      className="w-full max-w-full space-y-3"
    >
      <input {...getInputProps()} aria-label={`Choose your ${label}`} className="sr-only" />

      {upload || savedFile ? (
        <Card className="p-0 rounded-md shadow-sm border">
          <CardContent className="p-4 space-y-1.5">
            <div className="flex items-start gap-3">
              {renderThumbnail(upload?.preview)}

              <div className="min-w-0 flex-1 space-y-1 py-0.5">
                <div className="flex items-center justify-between gap-2">
                  <FileName
                    name={upload?.file.name ?? savedFile?.name}
                    href={upload ? undefined : savedFile?.href}
                  />
                  {upload ? (
                    <span className="text-xs text-muted-foreground">
                      {Math.round(upload.progress)}%
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-green-600">
                      <CheckCircle className="size-3" strokeWidth={2.5} /> Saved
                    </span>
                  )}
                </div>

                {upload ? <UploadProgress {...upload} /> : undefined}
              </div>
            </div>

            {upload ? undefined : (
              <CardAction className="flex gap-2">
                <Button
                  onClick={openFileDialog}
                  type="button"
                  className="px-4 h-min py-1 w-min border-none bg-primary/10 hover:bg-primary/15"
                >
                  Change
                </Button>

                {savedFile?.isRemovable ? (
                  <Button
                    onClick={handleRemove}
                    disabled={isRemoving}
                    type="button"
                    variant="destructive"
                    className="px-4 h-min py-1 w-min border-none bg-destructive/10 hover:bg-destructive/15"
                  >
                    {isRemoving ? 'Removing...' : 'Remove'}
                  </Button>
                ) : undefined}
              </CardAction>
            )}
          </CardContent>
        </Card>
      ) : (
        <Empty onClick={openFileDialog} className="border h-20 cursor-pointer">
          <EmptyContent className="text-center gap-1">
            <EmptyTitle className="font-normal text-sm text-muted-foreground">
              Drop your {label} here or{' '}
              <span className="font-medium text-primary">browse files</span>
            </EmptyTitle>
            <EmptyDescription className="mt-1 text-xs text-muted-foreground">
              {hint}
            </EmptyDescription>
          </EmptyContent>
        </Empty>
      )}

      {messages.map(message => (
        <p key={message} role="alert" className="text-sm text-destructive">
          {message}
        </p>
      ))}
    </div>
  );
}

function FileName({ name, href }: { name?: string; href?: string }) {
  const className = 'truncate text-xs font-medium text-foreground/80';

  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={`${className} hover:underline`}>
      {name}
    </a>
  ) : (
    <p className={className}>{name}</p>
  );
}

function UploadProgress({ file, progress }: Upload) {
  return (
    <>
      <div className="h-1.5 w-full rounded-full bg-accent">
        <div
          className={`h-1.5 rounded-md transition-all duration-300 ease-out ${getProgressColor(progress)}`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-xs text-muted-foreground">
        {formatBytes(Math.round(file.size * (progress / 100)))} of {formatBytes(file.size)}
      </p>
    </>
  );
}

// Only show green at 100%, transition from red to orange to yellow
function getProgressColor(progress: number) {
  if (progress < 33) return 'bg-red-500';
  if (progress < 66) return 'bg-orange-500';
  if (progress < 99) return 'bg-yellow-500';
  return 'bg-green-500';
}
