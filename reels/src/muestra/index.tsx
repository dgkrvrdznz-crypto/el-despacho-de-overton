import React from 'react'; import { registerRoot, Composition } from 'remotion'; import { Puigdemont, DUR_P, FPS_P } from './Puigdemont';
registerRoot(() => <Composition id="Expediente" component={Puigdemont} durationInFrames={DUR_P} fps={FPS_P} width={1080} height={1920} />);
