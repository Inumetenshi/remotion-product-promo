import React from 'react';
import {
  AbsoluteFill,
  Img,
  Series,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// Real product from [store-domain] (verified Dec 14, 2026):
// "New Intelligent G Shaped LED Lamp Bluetooth Speake Wireless Charger
// Atmosphere Lamp App Control For Bedroom Home Decor", $49.99, Black / US
const PRODUCT = {
  name: 'G-Shaped LED Lamp',
  tagline: 'Mood light, Bluetooth speaker \u00b7 wireless charger',
  price: '$49.99',
  image: 'glamp.jpg',
};

const COLORS = {
  bg: '#241a20',
  bgSoft: '#33222c',
  cream: '#f7ead9',
  muted: '#cbb7a6',
  rose: '#e8a2b4',
  roseDeep: '#c96f88',
};

const ProductScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardIn = spring({frame, fps, config: {damping: 16, stiffness: 90}});
  const cardY = interpolate(cardIn, [0, 1], [140, 0]);
  const cardScale = interpolate(cardIn, [0, 1], [0.92, 1]);

  const titleIn = spring({frame: frame - 14, fps, config: {damping: 18}});
  const pricePop = spring({
    frame: frame - 30,
    fps,
    config: {damping: 9, stiffness: 160, mass: 0.7},
  });
  const pillIn = interpolate(frame, [48, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Gentle Ken Burns drift on the photo so the scene never sits still.
  const zoom = interpolate(frame, [0, 120], [1.0, 1.07]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 30%, ${COLORS.bgSoft}, ${COLORS.bg} 75%)`,
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Georgia, "Times New Roman", serif',
      }}
    >
      <div
        style={{
          transform: `translateY(${cardY}px) scale(${cardScale})`,
          opacity: cardIn,
          width: 780,
          borderRadius: 44,
          overflow: 'hidden',
          boxShadow: '0 40px 90px rgba(0,0,0,0.55)',
          border: `3px solid ${COLORS.rose}55`,
        }}
      >
        <div style={{width: 780, height: 780, overflow: 'hidden'}}>
          <Img
            src={staticFile(PRODUCT.image)}
            style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: 56,
          textAlign: 'center',
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [36, 0])}px)`,
          padding: '0 90px',
        }}
      >
        <div style={{fontSize: 76, color: COLORS.cream, lineHeight: 1.12, fontWeight: 700}}>
          {PRODUCT.name}
        </div>
        <div style={{fontSize: 40, color: COLORS.muted, marginTop: 18, fontStyle: 'italic'}}>
          {PRODUCT.tagline}
        </div>
      </div>

      <div
        style={{
          marginTop: 44,
          transform: `scale(${pricePop})`,
          opacity: pricePop,
          background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDeep})`,
          color: '#2a121c',
          fontSize: 64,
          fontWeight: 800,
          padding: '18px 54px',
          borderRadius: 999,
          fontFamily: 'Arial, sans-serif',
          letterSpacing: 1,
        }}
      >
        {PRODUCT.price}
      </div>

      <div
        style={{
          marginTop: 34,
          opacity: pillIn,
          color: COLORS.cream,
          fontSize: 34,
          fontFamily: 'Arial, sans-serif',
          border: `2px solid ${COLORS.cream}66`,
          padding: '12px 36px',
          borderRadius: 999,
        }}
      >
        Free shipping · 30-day guarantee
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoIn = spring({frame, fps, config: {damping: 17}});
  const urlIn = spring({frame: frame - 16, fps, config: {damping: 18}});
  const codeIn = interpolate(frame, [34, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rule = interpolate(frame, [10, 34], [0, 340], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 38%, ${COLORS.bgSoft}, ${COLORS.bg} 78%)`,
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Georgia, "Times New Roman", serif',
        padding: '0 80px',
      }}
    >
      <div
        style={{
          opacity: logoIn,
          transform: `scale(${interpolate(logoIn, [0, 1], [0.9, 1])})`,
          textAlign: 'center',
        }}
      >
        <div style={{fontSize: 118, color: COLORS.cream, letterSpacing: 10, fontWeight: 700}}>
          YOUR BRAND
        </div>
        <div
          style={{
            height: 4,
            width: rule,
            background: COLORS.rose,
            margin: '36px auto 0',
            borderRadius: 2,
          }}
        />
      </div>

      <div
        style={{
          marginTop: 52,
          opacity: urlIn,
          transform: `translateY(${interpolate(urlIn, [0, 1], [30, 0])}px)`,
          fontSize: 58,
          color: COLORS.rose,
          fontFamily: 'Arial, sans-serif',
          fontWeight: 700,
        }}
      >
        [store-domain]
      </div>

      <div
        style={{
          marginTop: 58,
          opacity: codeIn,
          textAlign: 'center',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            border: `3px dashed ${COLORS.rose}`,
            color: COLORS.cream,
            fontSize: 44,
            fontWeight: 700,
            padding: '16px 42px',
            borderRadius: 18,
            letterSpacing: 2,
          }}
        >
          15% OFF — CODE: WARM15
        </div>
        <div style={{marginTop: 40, fontSize: 34, color: COLORS.muted}}>
          Free shipping · 30-day guarantee
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const StoreBrandGlampPromo: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={120}>
        <ProductScene />
      </Series.Sequence>
      <Series.Sequence durationInFrames={90}>
        <EndCard />
      </Series.Sequence>
    </Series>
  );
};
