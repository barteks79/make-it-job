import type { Application } from '@/db/schema';

import { FileText, UserRound } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { APPLICATION_STATUS_TONES } from '@/config/application-status';
import { cn } from '@/lib/utils';
import { Strands } from '../../_components/strands';

type SampleApplication = {
  position: string;
  workType: string;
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

export function ApplicationPath() {
  return (
    <div
      role="img"
      aria-label="A profile with skills and a resume, sent with three applications: one rejected, one accepted and one pending."
      className="absolute inset-0"
    >
      <Strands
        paths={getIncomingPaths()}
        direction="right"
        className="motion-safe:animate-reveal-right"
      />

      {SAMPLE_APPLICATIONS.map(({ status }, index) => (
        <Strands
          key={status}
          paths={getApplicationPaths(index)}
          direction="down"
          className={cn('motion-safe:animate-reveal-down', STATUS_LINES[status])}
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
  return (
    <div className="absolute inset-x-0 bottom-[62%] flex flex-col w-3/5 max-w-sm mx-auto rounded-xl bg-card shadow-raised">
      <div className="flex items-center gap-3 p-4">
        <span className="grid place-items-center size-10 rounded-full bg-raised shadow-raised">
          <UserRound className="size-4.5 text-muted-foreground" />
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-medium">Your profile</span>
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
      className="flex flex-col items-start gap-3 p-3 rounded-xl bg-card shadow-raised motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-4 motion-safe:duration-500 motion-safe:fill-mode-backwards"
      style={{ animationDelay: `${900 + index * 90}ms` }}
    >
      <span className="flex flex-col w-full">
        <span className="text-sm font-medium truncate">{position}</span>
        <span className="text-sm text-muted-foreground">{workType}</span>
      </span>
      <Badge variant="outline" className={cn('font-normal', APPLICATION_STATUS_TONES[status])}>
        {status}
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

    return `M0 ${startY.toFixed(2)}C12 ${twistY.toFixed(2)} 14 ${endY.toFixed(2)} 30 ${endY.toFixed(2)}H50`;
  });
}

// From the bottom of the profile to the top of one application
function getApplicationPaths(applicationIndex: number) {
  const applicationsCount = SAMPLE_APPLICATIONS.length;
  const linesCount = LINES_PER_APPLICATION * applicationsCount;
  const endX = 4 + ((applicationIndex + 0.5) / applicationsCount) * 92;

  return Array.from({ length: LINES_PER_APPLICATION }, (_, index) => {
    const position = (applicationIndex * LINES_PER_APPLICATION + index) / (linesCount - 1);
    const startX = 50 + 16 * Math.cos(Math.PI * position);
    const middle = (PROFILE_BOTTOM + APPLICATIONS_TOP) / 2;

    return `M${startX.toFixed(2)} ${PROFILE_BOTTOM}C${startX.toFixed(2)} ${middle} ${endX.toFixed(2)} ${middle} ${endX.toFixed(2)} ${APPLICATIONS_TOP}`;
  });
}
