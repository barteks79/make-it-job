import { useTranslations } from 'next-intl';
import { ProfilePreview } from '@/app/[locale]/(core)/dashboard/profile/_components/profile-preview';
import { AuthShowcase } from '../../_components/auth-showcase';
import { Strands } from '../../_components/strands';

const LINES_COUNT = 48;
const PROFILE_CENTER = 50; // percent of the panel

// Fills in while the user goes through the steps
export function ProfileShowcase({ resumeName }: { resumeName: string | null }) {
  const t = useTranslations('Auth');

  return (
    <AuthShowcase
      title={t('completeProfile.showcaseTitle')}
      description={t('completeProfile.showcaseText')}
    >
      <Strands
        paths={INCOMING_PATHS}
        area={{ x: 0, y: 0, width: PROFILE_CENTER, height: 100 }}
        direction="right"
      />

      <div className="absolute inset-0 flex p-8 overflow-y-auto scrollbar-thin">
        <div className="w-full max-w-sm m-auto">
          <ProfilePreview resumeName={resumeName} />
        </div>
      </div>
    </AuthShowcase>
  );
}

// A twisted ribbon from the side of the form, which ends behind the middle of the profile
const INCOMING_PATHS = Array.from({ length: LINES_COUNT }, (_, index) => {
  const position = index / (LINES_COUNT - 1);
  const startY = 62 + 24 * Math.cos(Math.PI * position);
  const twistY = 50 - 40 * Math.cos(Math.PI * position + 0.4);
  const endY = PROFILE_CENTER + 2.5 * Math.cos(Math.PI * position);

  return `M0 ${startY.toFixed(2)}C12 ${twistY.toFixed(2)} 14 ${endY.toFixed(2)} 30 ${endY.toFixed(2)}H${PROFILE_CENTER}`;
});
