'use client';

import { useTranslations } from 'next-intl';

import { CompanyLogo, CompanyMark } from '@/components/custom/company-mark';
import { FileUploader } from '../profile/_components/file-uploader';

type LogoFieldProps = {
  companyName: string;
  logo: string | null | undefined;
  onLogoChange: (logo: string | null) => void;
  onUploadingChange: (isUploading: boolean) => void;
};

// The file is sent right away, but the company gets it together with the offer
export function LogoField({ companyName, logo, onLogoChange, onUploadingChange }: LogoFieldProps) {
  const t = useTranslations('OfferForm');

  return (
    <FileUploader
      kind="logo"
      hint={t('logo.hint')}
      savedFile={logo ? { name: t('logo.title'), isRemovable: true } : null}
      renderThumbnail={preview =>
        preview ? (
          <CompanyLogo src={preview} className="size-12" />
        ) : (
          <CompanyMark name={companyName} logo={logo} className="size-12" />
        )
      }
      onSave={async key => onLogoChange(key)}
      onRemove={async () => onLogoChange(null)}
      onUploadingChange={onUploadingChange}
    />
  );
}
