import { useEffect, useState, type CSSProperties } from 'react';
import { site } from '../data/site';

type Build = { title: string; sub: string; meta: string; url: string };

type ReleaseAsset = {
  name: string;
  size: number;
  browser_download_url: string;
};
type Release = {
  name?: string;
  tag_name?: string;
  published_at?: string;
  assets?: ReleaseAsset[];
};

const fallbackUrl = site.releasesLatest;

const cardStyle: CSSProperties = {
  textDecoration: 'none',
  borderRadius: 18,
  border: '1px solid rgba(255,255,255,0.1)',
  background:
    'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015))',
  padding: '26px 28px',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
};

const iconCircleStyle: CSSProperties = {
  width: 34,
  height: 34,
  borderRadius: '50%',
  border: '1px solid transparent',
  background:
    'linear-gradient(rgba(15,9,22,0.92), rgba(15,9,22,0.92)) padding-box, linear-gradient(100deg, rgba(244,95,168,0.9), rgba(160,107,255,0.9) 55%, rgba(110,139,255,0.9)) border-box',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow:
    '0 0 16px rgba(160,107,255,0.32), inset 0 0 10px rgba(160,107,255,0.14)',
};

function fmtSize(bytes: number) {
  if (!bytes) return '';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default function DownloadCards() {
  const [release, setRelease] = useState<Release | null>(null);
  const [apiFailed, setApiFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(site.releasesApi)
      .then((r) => {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json();
      })
      .then((rel: Release) => {
        if (active) setRelease(rel);
      })
      .catch(() => {
        if (active) setApiFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  let versionLabel = 'Latest release · GitHub Releases';
  let arm: Build = {
    title: 'Apple Silicon',
    sub: 'For M-series Macs (M1 and newer).',
    meta: 'aarch64 · .dmg',
    url: fallbackUrl,
  };
  let intel: Build = {
    title: 'Intel',
    sub: 'For Intel-based Macs.',
    meta: 'x86_64 · .dmg',
    url: fallbackUrl,
  };

  if (release) {
    const date = release.published_at
      ? new Date(release.published_at).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })
      : '';
    versionLabel =
      (release.name || release.tag_name || 'Latest release') +
      (date ? ' · ' + date : '');
    const dmgs = (release.assets || []).filter((a) => /\.dmg$/i.test(a.name));
    const armAsset = dmgs.find((a) => /aarch64|arm64/i.test(a.name));
    const intelAsset = dmgs.find((a) => /x64|x86_64|intel/i.test(a.name));
    if (armAsset)
      arm = {
        ...arm,
        url: armAsset.browser_download_url,
        meta: armAsset.name + ' · ' + fmtSize(armAsset.size),
      };
    if (intelAsset)
      intel = {
        ...intel,
        url: intelAsset.browser_download_url,
        meta: intelAsset.name + ' · ' + fmtSize(intelAsset.size),
      };
  }

  const builds = [arm, intel];

  return (
    <>
      <span
        style={{
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          fontSize: 13,
          color: '#8ceedd',
        }}
      >
        {versionLabel}
      </span>

      <div
        style={{
          width: '100%',
          marginTop: 18,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 18,
          textAlign: 'left',
        }}
      >
        {builds.map((b) => (
          <a
            key={b.title}
            href={b.url}
            target="_blank"
            rel="noopener"
            className="pn-build-card"
            style={cardStyle}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <span
                style={{
                  fontFamily: 'Sora, sans-serif',
                  fontWeight: 600,
                  fontSize: 18,
                  color: '#f0ebf9',
                }}
              >
                {b.title}
              </span>
              <span style={iconCircleStyle}>
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M8 2 V11 M8 11 L4.5 7.5 M8 11 L11.5 7.5 M3 13.5 H13"
                    stroke="#fff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
            <span style={{ fontSize: 14, color: '#a89fc0' }}>{b.sub}</span>
            <span
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                fontSize: 12,
                color: '#8b7fa8',
                overflowWrap: 'anywhere',
              }}
            >
              {b.meta}
            </span>
          </a>
        ))}
      </div>

      {apiFailed && (
        <p style={{ margin: '6px 0 0', fontSize: 13.5, color: '#8b7fa8' }}>
          Couldn't reach the GitHub API — the buttons above link to the latest
          releases page instead.
        </p>
      )}
    </>
  );
}
