import { useEffect, useRef, useState, type CSSProperties } from 'react';

const frameStyle: CSSProperties = {
  position: 'relative',
  borderRadius: 14,
  padding: 1,
  background:
    'linear-gradient(160deg, rgba(255,110,176,0.5), rgba(160,107,255,0.35) 40%, rgba(255,255,255,0.06) 80%)',
  cursor: 'pointer',
};

const glowStyle: CSSProperties = {
  position: 'absolute',
  inset: '-8% -6% auto',
  height: '90%',
  background:
    'radial-gradient(closest-side, rgba(160,107,255,0.22), rgba(160,107,255,0) 72%)',
  pointerEvents: 'none',
};

const imgStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  height: 'auto',
  borderRadius: 13,
  boxShadow: '0 40px 120px rgba(0,0,0,0.55)',
};

const overlaySpanStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 12,
  fontFamily: 'Sora, sans-serif',
  fontWeight: 600,
  fontSize: 15.5,
  color: '#ffffff',
  padding: '14px 28px',
  borderRadius: 999,
  border: '1px solid transparent',
  background:
    'linear-gradient(rgba(15,9,22,0.9), rgba(15,9,22,0.9)) padding-box, linear-gradient(100deg, rgba(244,95,168,0.9), rgba(160,107,255,0.9) 55%, rgba(110,139,255,0.9)) border-box',
  boxShadow:
    '0 0 32px rgba(160,107,255,0.4), 0 12px 40px rgba(0,0,0,0.5), inset 0 0 18px rgba(160,107,255,0.15)',
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
};

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onTime = () => {
      localStorage.setItem('pn-screencast-t', String(video.currentTime));
    };
    const onEnded = () => {
      localStorage.setItem('pn-screencast-t', '0');
      setPlaying(false);
      setVideoStarted(false);
    };
    video.addEventListener('timeupdate', onTime);
    video.addEventListener('ended', onEnded);
    return () => {
      video.removeEventListener('timeupdate', onTime);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) {
      v.pause();
      setPlaying(false);
    } else {
      if (!videoStarted) {
        const saved = parseFloat(localStorage.getItem('pn-screencast-t') || '0');
        if (saved && v.duration && saved < v.duration - 1) v.currentTime = saved;
      }
      v.play().catch(() => {});
      setPlaying(true);
      setVideoStarted(true);
    }
  };

  return (
    <>
      <div style={glowStyle} />
      <div onClick={toggle} style={frameStyle}>
        <img
          src="assets/paintnode-editor.png"
          alt="PaintNode editor with AI retouch layers and generate-image tasks"
          style={imgStyle}
        />
        <video
          ref={videoRef}
          src="assets/hero-screencast.mp4"
          playsInline
          preload="metadata"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: 13,
            opacity: videoStarted ? 1 : 0,
            transition: 'opacity 0.5s ease',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 13,
            background: 'rgba(10,6,16,0.35)',
            opacity: playing ? 0 : 1,
            pointerEvents: 'none',
            transition: 'opacity 0.4s ease',
          }}
        >
          <span style={overlaySpanStyle}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3.5 2.2 L11.5 7 L3.5 11.8 Z" fill="#ffffff" />
            </svg>
            {videoStarted ? 'Resume the demo' : 'Watch the demo'}
          </span>
        </div>
      </div>
    </>
  );
}
