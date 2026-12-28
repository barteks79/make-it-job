import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';

import { APP_NAME } from '@/config/metadata';
import { routing, type AppLocale } from '@/i18n/routing';
import { getPixels, PIXEL_COLUMNS, PIXEL_ROWS, PIXEL_SIZE } from './_components/pixel-word';

export const alt = APP_NAME;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The dark theme from globals.css, the picture can't read CSS variables
const COLORS = { text: '#f8f9fb', muted: '#a3a6ad', pixels: '#00d1f0' } as const;

const FONT = 'Funnel Display';
const HEADING_SIZE = 136;
const CAPITAL_HEIGHT = HEADING_SIZE * 0.7;
const LOGO_HEIGHT = 40;

// Read once here, so the pictures can be made while the app is built
const [background, logo, font] = await Promise.all(
  ['background.png', 'logo.svg', 'funnel-display-medium.ttf'].map(fileName =>
    readFile(path.join(process.cwd(), 'src/assets/link-preview', fileName))
  )
);

type LinkPreviewProps = { params: Promise<{ locale: AppLocale }> };

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

// The picture sites such as LinkedIn show next to a link to any page. To change the logo on it,
// replace src/assets/link-preview/logo.svg
export default async function LinkPreviewImage({ params }: LinkPreviewProps) {
  // Not a page, so the language has to be given
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '64px 72px',
        fontFamily: FONT,
        color: COLORS.text
      }}
    >
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img
        src={toDataUrl(background, 'image/png')}
        {...size}
        style={{ position: 'absolute', top: 0, left: 0 }}
      />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img src={toDataUrl(logo, 'image/svg+xml')} height={LOGO_HEIGHT} />

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: HEADING_SIZE,
            lineHeight: 1,
            letterSpacing: '-0.035em'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: HEADING_SIZE * 0.24 }}>
            {t('Landing.hero.beforeIt')}
            <PixelWord />
          </div>
          {t('Landing.hero.afterIt')}
        </div>

        <div style={{ marginTop: 36, fontSize: 34, color: COLORS.muted }}>
          {t('Metadata.linkPreview')}
        </div>
      </div>
    </div>,
    { ...size, fonts: [{ name: FONT, data: font, weight: 500 }] }
  );
}

function PixelWord() {
  return (
    <svg
      viewBox={`0 0 ${PIXEL_COLUMNS} ${PIXEL_ROWS}`}
      width={(CAPITAL_HEIGHT * PIXEL_COLUMNS) / PIXEL_ROWS}
      height={CAPITAL_HEIGHT}
      fill={COLORS.pixels}
      style={{ marginTop: HEADING_SIZE * 0.07 }} // down to the line the letters stand on
    >
      {getPixels().map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={PIXEL_SIZE} height={PIXEL_SIZE} />
      ))}
    </svg>
  );
}

const toDataUrl = (file: Buffer, type: string) => `data:${type};base64,${file.toString('base64')}`;
