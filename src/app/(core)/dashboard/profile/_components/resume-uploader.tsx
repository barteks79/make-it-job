'use client';

import { useState } from 'react';
import { removeResume, saveResume } from '../_actions/save-resume';

import { FileText } from 'lucide-react';
import { FileUploader } from './file-uploader';

export function ResumeUploader({ initialFileName }: { initialFileName: string | null }) {
  const [fileName, setFileName] = useState(initialFileName);

  return (
    <FileUploader
      kind="resume"
      label="resume"
      hint="PDF, DOC, DOCX (max 10MB)"
      savedFile={
        fileName ? { name: fileName, href: '/dashboard/profile/resume', isRemovable: true } : null
      }
      renderThumbnail={() => (
        <div className="flex size-10 shrink-0 items-center justify-center rounded bg-orange-100">
          <FileText className="size-6 text-orange-600" />
        </div>
      )}
      onSave={async (key, file) => {
        await saveResume({ key, fileName: file.name });
        setFileName(file.name);
      }}
      onRemove={async () => {
        await removeResume();
        setFileName(null);
      }}
    />
  );
}
