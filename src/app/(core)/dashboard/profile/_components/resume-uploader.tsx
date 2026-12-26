'use client';

import { removeResume, saveResume } from '../_actions/save-resume';

import { FileText } from 'lucide-react';
import { FileUploader } from './file-uploader';

type ResumeUploaderProps = {
  fileName: string | null;
  onFileNameChange: (fileName: string | null) => void;
};

export function ResumeUploader({ fileName, onFileNameChange }: ResumeUploaderProps) {
  return (
    <FileUploader
      kind="resume"
      label="resume"
      hint="PDF, DOC or DOCX, up to 10 MB"
      savedFile={
        fileName ? { name: fileName, href: '/dashboard/profile/resume', isRemovable: true } : null
      }
      renderThumbnail={() => (
        <div className="grid place-items-center size-12 shrink-0 rounded-lg bg-orange-500/12 text-orange-700 dark:text-orange-300">
          <FileText aria-hidden="true" className="size-5" />
        </div>
      )}
      onSave={async (key, file) => {
        await saveResume({ key, fileName: file.name });
        onFileNameChange(file.name);
      }}
      onRemove={async () => {
        await removeResume();
        onFileNameChange(null);
      }}
    />
  );
}
