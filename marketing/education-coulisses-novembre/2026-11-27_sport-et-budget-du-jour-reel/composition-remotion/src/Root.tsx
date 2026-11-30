import React from 'react';
import {Composition, staticFile} from 'remotion';
import {Reel} from './Reel';
import {FPS, H, W, compute} from './spec';

export const Root: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={FPS}
    defaultProps={{raw: {}}}
    calculateMetadata={async () => {
      const raw = await (await fetch(staticFile('spec.json'))).json();
      return {durationInFrames: Math.round(compute(raw).D * FPS), props: {raw}};
    }}
  />
);
