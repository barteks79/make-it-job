'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useSelectedOffer } from '@/store/selected-offer-context';
import { XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PostDetailsSkeleton } from './post-details-skeleton';
import { cn } from '@/lib/utils';

const KEYBOARD_STEP = 24;

type PanelSize = { width: number; min: number; max: number };

// Slides open once an offer is selected. The content keeps its final width all the time,
// so the text does not rewrap while the panel is opening.
export function DetailsPanel({ children }: { children: React.ReactNode }) {
  const t = useTranslations('Offers');
  const { selectedId, isLoading, closeOffer } = useSelectedOffer();
  const isOpen = Boolean(selectedId);

  const contentRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<PanelSize>();
  const [customWidth, setCustomWidth] = useState<number>();
  const [isResizing, setIsResizing] = useState(false);

  // The limits live in globals.css and depend on the window size, so the real values are read back
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const observer = new ResizeObserver(() => setSize(measurePanel(content)));
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  // Another offer starts from its top
  useLayoutEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [selectedId]);

  return (
    <aside
      aria-label={t('details.label')}
      inert={!isOpen}
      style={
        customWidth ? ({ '--details-width': `${customWidth}px` } as React.CSSProperties) : undefined
      }
      className={cn(
        'relative hidden shrink-0 h-full overflow-hidden xl:block',
        isOpen ? 'w-details' : 'w-0',
        isResizing
          ? undefined
          : 'transition-[width] duration-300 ease-out motion-reduce:transition-none'
      )}
    >
      <ResizeHandle size={size} onResize={setCustomWidth} onResizingChange={setIsResizing} />

      <div
        ref={contentRef}
        className="flex flex-col w-details min-w-details-min max-w-details-max h-full bg-sidebar border-l"
      >
        <header className="flex shrink-0 justify-between items-center h-9 pl-5 pr-1.5 border-b">
          <h2 className="text-xs text-muted-foreground">{t('details.label')}</h2>
          <Button
            aria-label={t('details.close')}
            className="size-7 cursor-pointer"
            variant="ghost"
            size="icon"
            onClick={closeOffer}
          >
            <XIcon />
          </Button>
        </header>

        <div
          ref={scrollRef}
          aria-busy={isLoading}
          className="flex-1 min-h-0 px-5 overflow-y-auto scrollbar-thin"
        >
          {isLoading ? <PostDetailsSkeleton /> : undefined}
          {/* Only hidden, because mounting it again would show its own skeleton for longer */}
          <div className={isLoading ? 'hidden' : 'contents'}>{children}</div>
        </div>
      </div>
    </aside>
  );
}

type ResizeHandleProps = {
  size: PanelSize | undefined;
  onResize: (width: number) => void;
  onResizingChange: (isResizing: boolean) => void;
};

function ResizeHandle({ size, onResize, onResizingChange }: ResizeHandleProps) {
  const t = useTranslations('Offers');
  const dragStart = useRef<{ x: number; width: number }>(null);

  function resizeTo(width: number) {
    if (!size) return;
    onResize(Math.min(Math.max(width, size.min), size.max));
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !size) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { x: event.clientX, width: size.width };
    onResizingChange(true);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragStart.current) return;

    // The panel is on the right side, so moving left makes it wider
    resizeTo(dragStart.current.width + dragStart.current.x - event.clientX);
  }

  function handleDragEnd() {
    dragStart.current = null;
    onResizingChange(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!size) return;

    const widths: Record<string, number> = {
      ArrowLeft: size.width + KEYBOARD_STEP,
      ArrowRight: size.width - KEYBOARD_STEP,
      Home: size.min,
      End: size.max
    };

    if (!(event.key in widths)) return;

    event.preventDefault();
    resizeTo(widths[event.key]);
  }

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-label={t('details.resize')}
      aria-orientation="vertical"
      aria-valuenow={size?.width}
      aria-valuemin={size?.min}
      aria-valuemax={size?.max}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onLostPointerCapture={handleDragEnd}
      onKeyDown={handleKeyDown}
      className="group absolute inset-y-0 left-0 z-10 flex items-center w-3 outline-none cursor-col-resize select-none touch-none"
    >
      <span className="absolute inset-y-0 left-0 w-0.5 transition-colors group-hover:bg-primary group-focus-visible:bg-primary group-active:bg-primary" />
      <span className="ml-1 w-1 h-10 rounded-full bg-input transition-colors group-hover:bg-primary group-focus-visible:bg-primary group-active:bg-primary" />
    </div>
  );
}

function measurePanel(content: HTMLElement): PanelSize {
  const { minWidth, maxWidth } = getComputedStyle(content);

  return {
    width: Math.round(content.offsetWidth),
    min: Math.round(parseFloat(minWidth)),
    max: Math.round(parseFloat(maxWidth))
  };
}
