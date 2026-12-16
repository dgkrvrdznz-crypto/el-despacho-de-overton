import React from 'react';
import { Composition } from 'remotion';
import { Reel, ReelProps, FPS, COLA } from './Reel';

export const Root: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel}
    fps={FPS}
    width={1080}
    height={1920}
    durationInFrames={FPS * 40}
    defaultProps={{ caso: null, palabras: null } as unknown as ReelProps}
    calculateMetadata={({ props }) => ({
      durationInFrames: Math.ceil((props.palabras.duracion + COLA) * FPS),
    })}
  />
);
