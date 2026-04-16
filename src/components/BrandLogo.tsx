import { useState } from 'react';
import type { Brand } from '../lib/supabase';

interface BrandLogoProps {
  brand: Brand;
  size?: number;
  style?: React.CSSProperties;
}

// Build an ordered list of URLs to try for a given brand
function buildLogoSources(brand: Brand): string[] {
  const sources: string[] = [];

  // 1) DB stored URL
  if (brand.logo_url) sources.push(brand.logo_url);

  // 2) Free API Fallbacks (that accurately return errors instead of identical generic "globe" icons when missing)
  if (brand.logo_domain) {
    sources.push(`https://icon.horse/icon/${brand.logo_domain}`);
    sources.push(`https://external-content.duckduckgo.com/ip3/${brand.logo_domain}.ico`);
  }

  return sources;
}

function getInitials(name: string) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

const CAT_GRADIENT: Record<string, string> = {
  budget: 'linear-gradient(135deg, #0a2a2a, #041414)',
  'mid-range': 'linear-gradient(135deg, #2a2408, #141202)',
  premium: 'linear-gradient(135deg, #2a1e04, #150f02)',
};

export default function BrandLogo({ brand, size = 52, style }: BrandLogoProps) {
  const sources = buildLogoSources(brand);
  const [srcIndex, setSrcIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [allFailed, setAllFailed] = useState(sources.length === 0);

  const currentSrc = sources[srcIndex] ?? null;
  const showImg = !!currentSrc && !allFailed;
  const gradient = CAT_GRADIENT[brand.category_slug] ?? 'linear-gradient(135deg, #111, #000)';

  function handleError() {
    if (srcIndex + 1 < sources.length) {
      // Try next source
      setLoaded(false);
      setSrcIndex(i => i + 1);
    } else {
      // All exhausted → show initials
      setAllFailed(true);
    }
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.18),
        border: '1px solid rgba(255,255,255,0.1)',
        background: showImg && loaded ? '#ffffff' : gradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        flexShrink: 0,
        position: 'relative',
        transition: 'background 0.3s ease',
        padding: showImg && loaded ? Math.round(size * 0.1) : 0,
        ...style,
      }}
    >
      {/* Initials — always rendered underneath as fallback layer */}
      <span
        aria-hidden={showImg && loaded}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: size * 0.30,
          fontWeight: 800,
          color: 'rgba(255,255,255,0.45)',
          letterSpacing: '-1px',
          fontFamily: 'Playfair Display, serif',
          opacity: loaded ? 0 : 1,
          transition: 'opacity 0.3s ease',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {getInitials(brand.name)}
      </span>

      {/* Logo image */}
      {showImg && (
        <img
          key={currentSrc}           /* force re-mount on src change */
          src={currentSrc}
          alt={`${brand.name} logo`}
          onLoad={() => setLoaded(true)}
          onError={handleError}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.4s ease',
            borderRadius: Math.round(size * 0.08),
          }}
        />
      )}
    </div>
  );
}
