import { useState } from 'react';
import { Play } from 'lucide-react';

interface LiteYouTubePlayerProps {
  videoId: string;
  title: string;
  fallbackImage?: string;
}

export function extractYouTubeId(url: string): string {
  const match = url.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|v\/|shorts\/|watch\?v=|watch\?.+&v=))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : '';
}

export function LiteYouTubePlayer({
  videoId,
  title,
  fallbackImage
}: LiteYouTubePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbStage, setThumbStage] = useState<'maxres' | 'hq' | 'local' | 'none'>('maxres');

  const thumbUrl =
    thumbStage === 'maxres'
      ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
      : thumbStage === 'hq'
        ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
        : thumbStage === 'local' && fallbackImage
          ? fallbackImage
          : '';

  const advanceFallback = () => {
    setThumbStage((prev) => {
      if (prev === 'maxres') return 'hq';
      if (prev === 'hq' && fallbackImage) return 'local';
      return 'none';
    });
  };

  if (isPlaying && videoId) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-[#0B162C]">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group/video relative block aspect-video w-full overflow-hidden bg-[#0D1A33] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
    >
      {thumbUrl ? (
        <img
          src={thumbUrl}
          alt={title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={(e) => {
            // YouTube serves a 120x90 grey placeholder when maxresdefault does not exist
            if (thumbStage === 'maxres' && e.currentTarget.naturalWidth <= 120) {
              advanceFallback();
            }
          }}
          onError={advanceFallback}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/video:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#0D1A33] px-6 text-center">
          <span className="font-mono text-xs text-[#38BDF8]">Video Preview</span>
          <span className="mt-1 line-clamp-2 font-display text-sm font-semibold text-[#F1F5F9]">
            {title}
          </span>
        </div>
      )}

      {/* Measured contrast scrim for crisp Play button legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081226]/80 via-[#081226]/25 to-[#081226]/10 transition-opacity duration-300 group-hover/video:opacity-85"
      />

      {/* Centered Play Control */}
      <span
        aria-hidden="true"
        className="btn-gradient-primary pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-sky-200/35 text-white shadow-lg transition-transform duration-200 ease-out group-hover/video:scale-110"
      >
        <Play className="ml-0.5 h-6 w-6 fill-current" />
      </span>

      <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[11px] font-medium text-white/90">
        Click to play video
      </span>
    </button>
  );
}
