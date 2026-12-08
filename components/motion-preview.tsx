'use client';

import { Pause, Play } from 'lucide-react';
import { usePreviewPlayback } from '@/hooks/use-preview-playback';
import { useEffect, useRef, useState } from 'react';

type Props = {
  clip: string;
  title: string;
  caption: string;
};

export function MotionPreview({ clip, title, caption }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const { ready, shouldPlay, setOverride } = usePreviewPlayback(video);
  const [playing, setPlaying] = useState(false);
  const path = `/motion/${clip}`;

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (shouldPlay) {
      // Some browsers require the reader to press Play, even for a muted clip.
      void node.play().catch(() => {});
    } else {
      node.pause();
    }
  }, [shouldPlay]);

  function togglePlayback() {
    const node = video.current;
    if (!node) return;
    const shouldPlay = node.paused;
    setOverride(shouldPlay);
    if (shouldPlay) void node.play().catch(() => {});
    else node.pause();
  }

  return (
    <figure className="motion-preview" data-clip={clip}>
      <video ref={video} src={`${path}.mp4`} poster={`${path}.webp`}
        width={840} height={396} preload="none" muted playsInline loop
        aria-label={`${title}. ${caption}`}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <figcaption>
        <span>{caption}</span>
        <div className="motion-controls">
          {ready && <button type="button" onClick={togglePlayback}
            title={playing ? 'Pause' : 'Play'} aria-label={`${playing ? 'Pause' : 'Play'} ${title} animation`}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          </button>}
          <a href={`${path}.mp4`} aria-label={`Open ${title} MP4 video`}>MP4</a>
        </div>
      </figcaption>
    </figure>
  );
}
