import React from 'react';
import {Composition} from 'remotion';
import {StoreBrandPromo} from './StoreBrandPromo';
import {StoreBrandGlampPromo} from './GlampPromo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition
      id="StoreBrandPromo"
      component={StoreBrandPromo}
      durationInFrames={210}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="StoreBrandGlampPromo"
      component={StoreBrandGlampPromo}
      durationInFrames={210}
      fps={30}
      width={1080}
      height={1920}
    />
    </>
  );
};
