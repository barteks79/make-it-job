import { useTranslations } from 'next-intl';
import type { Application } from '@/db/schema';
import type { WorkType } from '@/types/job-post';

import { FileText, UserRound } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { OptionLabel } from '@/components/custom/option-label';
import { APPLICATION_STATUS_TONES } from '@/config/application-status';
import { cn } from '@/lib/utils';
import { Strands } from '../../_components/strands';

type SampleApplication = {
  position: string;
  workType: WorkType;
  status: Application['status'];
};

const SAMPLE_SKILLS: Readonly<string[]> = ['React', 'TypeScript', 'Node.js', 'PostgreSQL'];

const SAMPLE_APPLICATIONS: Readonly<SampleApplication[]> = [
  { position: 'UI Designer', workType: 'Hybrid', status: 'Rejected' },
  { position: 'Frontend Developer', workType: 'Remote', status: 'Accepted' },
  { position: 'Data Engineer', workType: 'On-site', status: 'Pending' }
];

const LINES_PER_APPLICATION = 16;

// Lines lose their strength where an application was not accepted
const STATUS_LINES: Readonly<Record<Application['status'], string>> = {
  Accepted: '',
  Pending: 'opacity-55',
  Rejected: 'opacity-25'
};

// Positions in percent of the panel height. Have to match `bottom-[62%]` and `top-[70%]` below
const PROFILE_BOTTOM = 38;
const APPLICATIONS_TOP = 70;
const PROFILE_CENTER = 50;

export function ApplicationPath() {
  const t = useTranslations('Auth');

  return (
    <div
      role="img"
      aria-label={t('signUp.pathLabel')}
      className="absolute inset-0"
    >
      <Strands
        paths={getIncomingPaths()}
        area={{ x: 0, y: 0, width: PROFILE_CENTER, height: 100 }}
        direction="right"
      />

      {SAMPLE_APPLICATIONS.map(({ status }, index) => (
        <Strands
          key={status}
          paths={getApplicationPaths(index)}
          area={{
            x: 0,
            y: PROFILE_BOTTOM,
            width: 100,
            height: APPLICATIONS_TOP - PROFILE_BOTTOM
          }}
          direction="down"
          className={STATUS_LINES[status]}
        />
      ))}

      <SampleProfile />

      <ul className="absolute inset-x-6 top-[70%] grid grid-cols-3 gap-2 xl:inset-x-8 xl:gap-3">
        {SAMPLE_APPLICATIONS.map((application, index) => (
          <SampleApplicationCard key={application.status} application={application} index={index} />
        ))}
      </ul>
    </div>
  );
}

function SampleProfile() {
  const t = useTranslations('Auth');

  return (
    <div className="absolute inset-x-0 bottom-[62%] flex flex-col w-3/5 max-w-sm mx-auto rounded-xl bg-card shadow-raised">
      <div className="flex items-center gap-3 p-4">
        <span className="grid place-items-center size-10 rounded-full bg-raised shadow-raised">
          <UserRound className="size-4.5 text-muted-foreground" />
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-medium">{t('signUp.yourProfile')}</span>
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <FileText className="size-3.5" />
            resume.pdf
          </span>
        </span>
      </div>

      <ul className="flex flex-wrap gap-1.5 p-4 border-t">
        {SAMPLE_SKILLS.map(skill => (
          <li key={skill}>
            <Badge variant="outline" className="font-normal bg-secondary">
              {skill}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SampleApplicationCard({
  application,
  index
}: {
  application: SampleApplication;
  index: number;
}) {
  const { position, workType, status } = application;

  return (
    <li
      className="flex flex-col items-start gap-3 p-3 rounded-xl bg-card shadow-raised [--card-from-y:1rem] motion-safe:animate-strands-card"
      style={{ animationDelay: `${1450 + index * 80}ms` }}
    >
      <span className="flex flex-col w-full">
        <span className="text-sm font-medium truncate">{position}</span>
        <span className="text-sm text-muted-foreground"><OptionLabel group="workType" value={workType} /></span>
      </span>
      <Badge variant="outline" className={cn('font-normal', APPLICATION_STATUS_TONES[status])}>
        <OptionLabel group="status" value={status} />
      </Badge>
    </li>
  );
}

// A twisted ribbon from the side of the form to the profile. Its flat end is hidden behind the
// profile, which is narrower on large screens
function getIncomingPaths() {
  const linesCount = LINES_PER_APPLICATION * SAMPLE_APPLICATIONS.length;

  return Array.from({ length: linesCount }, (_, index) => {
    const position = index / (linesCount - 1);
    const startY = 58 + 24 * Math.cos(Math.PI * position);
    const twistY = 38 - 40 * Math.cos(Math.PI * position + 0.4);
    const endY = PROFILE_BOTTOM - 7 + 2.5 * Math.cos(Math.PI * position);

    return `M0 ${startY.toFixed(2)}C12 ${twistY.toFixed(2)} 14 ${endY.toFixed(2)} 30 ${endY.toFixed(2)}H${PROFILE_CENTER}`;
  });
}

// From the bottom of the profile to the top of one application
function getApplicationPaths(applicationIndex: number) {
  const applicationsCount = SAMPLE_APPLICATIONS.length;
  const linesCount = LINES_PER_APPLICATION * applicationsCount;
  const endX = 4 + ((applicationIndex + 0.5) / applicationsCount) * 92;

  return Array.from({ length: LINES_PER_APPLICATION }, (_, index) => {
    const position = (applicationIndex * LINES_PER_APPLICATION + index) / (linesCount - 1);
    const startX = PROFILE_CENTER + 16 * Math.cos(Math.PI * position);
    const middle = (PROFILE_BOTTOM + APPLICATIONS_TOP) / 2;

    return `M${startX.toFixed(2)} ${PROFILE_BOTTOM}C${startX.toFixed(2)} ${middle} ${endX.toFixed(2)} ${middle} ${endX.toFixed(2)} ${APPLICATIONS_TOP}`;
  });
}
