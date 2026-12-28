'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useFileUpload, formatBytes } from '@/hooks/use-file-upload';
import { createUpload } from '../_actions/create-upload';
import { prepareAvatar, prepareLogo } from '@/lib/storage/prepare-image';
import { sendFile } from '@/lib/storage/send-file';

import { UploadIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { cn } from '@/lib/utils';
import { UPLOAD_RULES, type UploadKind } from '@/config/uploads';
import { useErrorMessage } from '@/hooks/use-error-message';

type FileUploaderProps = {
  kind: UploadKind;
  hint: string;
  savedFile: { name: string; href?: string; isRemovable: boolean } | null;
  renderThumbnail: (preview?: string) => React.ReactNode;
  onSave: (key: string, file: File) => Promise<void>;
  onRemove: () => Promise<void>;
  onUploadingChange?: (isUploading: boolean) => void;
};

// Pictures are made smaller before they are sent, a resume goes as it is
const PREPARE_FILE: Readonly<Partial<Record<UploadKind, (file: File) => Promise<File>>>> = {
  avatar: prepareAvatar,
  logo: prepareLogo
};

type Upload = { file: File; preview?: string; progress: number };

export function FileUploader({
  kind,
  hint,
  savedFile,
  renderThumbnail,
  onSave,
  onRemove,
  onUploadingChange
}: FileUploaderProps) {
  const t = useTranslations('Profile');
  const getMessage = useErrorMessage();
  const [upload, setUpload] = useState<Upload | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { contentTypes, maxSize } = UPLOAD_RULES[kind];

  const uploadFile = async (file: File, preview?: string) => {
    setError(null);
    setUpload({ file, preview, progress: 0 });
    onUploadingChange?.(true);

    try {
      const sentFile = (await PREPARE_FILE[kind]?.(file)) ?? file;
      const { upload: target, error: uploadError } = await createUpload({
        kind,
        fileName: sentFile.name
      });
      if (!target) return setError(getMessage(uploadError));

      await sendFile(target, sentFile, progress => setUpload({ file, preview, progress }));
      await onSave(target.key, file);
    } catch (err) {
      console.error(err);
      setError(t(`uploads.${kind}.saveError`));
    } finally {
      setUpload(null);
      onUploadingChange?.(false);
      if (preview) URL.revokeObjectURL(preview);
    }
  };

  const [
    { errors, isDragging },
    { handleDragEnter, handleDragLeave, handleDragOver, handleDrop, openFileDialog, getInputProps }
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
      setError(t(`uploads.${kind}.removeError`));
    } finally {
      setIsRemoving(false);
    }
  };

  const messages = error ? [error] : errors.map(getMessage);

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={upload ? event => event.preventDefault() : handleDrop}
      className="@container flex flex-col gap-2.5"
    >
      <input
        {...getInputProps()}
        aria-label={t(`uploads.${kind}.choose`)}
        tabIndex={-1}
        className="sr-only"
      />

      {upload || savedFile ? (
        <div
          className={cn(
            'flex flex-col @md:flex-row @md:items-center gap-x-4 gap-y-3 p-3 rounded-xl bg-raised shadow-raised transition-shadow',
            { 'ring-2 ring-ring/60': isDragging }
          )}
        >
          <div className="flex flex-1 items-center gap-3.5 min-w-0">
            {renderThumbnail(upload?.preview)}

            <div className="flex flex-1 flex-col gap-0.5 min-w-0">
              <FileName
                name={upload?.file.name ?? savedFile?.name}
                href={upload ? undefined : savedFile?.href}
              />
              {upload ? (
                <UploadProgress {...upload} />
              ) : (
                <p className="text-xs text-muted-foreground">{hint}</p>
              )}
            </div>
          </div>

          {upload ? undefined : (
            <div className="flex gap-2">
              <Button onClick={openFileDialog} type="button" variant="outline" size="sm">
                {t('uploads.change')}
              </Button>

              {savedFile?.isRemovable ? (
                <Button
                  onClick={handleRemove}
                  disabled={isRemoving}
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                >
                  {isRemoving ? t('uploads.removing') : t('uploads.remove')}
                </Button>
              ) : undefined}
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={openFileDialog}
          type="button"
          className={cn(
            'flex items-center gap-3.5 p-3 w-full rounded-xl border border-dashed border-input text-left outline-none transition-colors cursor-pointer hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring/60',
            { 'border-ring bg-accent/50': isDragging }
          )}
        >
          <span className="grid place-items-center size-12 shrink-0 rounded-lg bg-secondary text-muted-foreground">
            <UploadIcon aria-hidden="true" className="size-4.5" />
          </span>

          <span className="flex flex-col gap-0.5 min-w-0">
            <span className="text-sm font-medium">{t(`uploads.${kind}.drop`)}</span>
            <span className="text-xs text-muted-foreground">{hint}</span>
          </span>
        </button>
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
  const className = 'truncate text-sm font-medium';

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(className, 'underline-offset-4 hover:underline')}
    >
      {name}
    </a>
  ) : (
    <p className={className}>{name}</p>
  );
}

function UploadProgress({ file, progress }: Upload) {
  const t = useTranslations('Profile');

  return (
    <div className="flex flex-col gap-1.5 pt-1">
      <div className="h-1 w-full rounded-full bg-accent overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="flex justify-between text-xs text-muted-foreground tabular-nums">
        <span>
          {t('uploads.progress', {
            sent: formatBytes(Math.round(file.size * (progress / 100))),
            total: formatBytes(file.size)
          })}
        </span>
        <span>{Math.round(progress)}%</span>
      </p>
    </div>
  );
}
