import React from 'react'; import { registerRoot, Composition } from 'remotion'; import { ReelMapa, PortadaMapa, durMapa, FPS_P, CasoMapa } from './ReelMapa'; import { Realismo } from '../biblioteca';
// Un vídeo por archivo de casos/: el nombre del archivo es el id. No hay que registrar nada.
declare const require: any;
const ctx = require.context('./casos', false, /\.tsx$/);
const casos: [string, CasoMapa][] = ctx.keys().map((k: string) => [k.slice(2, -4), ctx(k).caso]);
registerRoot(() => <>{casos.map(([id, c]) => { const C = () => <Realismo si={!!c.real}><ReelMapa c={c} /></Realismo>; const Q = () => <Realismo si={!!c.real}><PortadaMapa c={c} /></Realismo>; return <React.Fragment key={id}><Composition id={id} component={C} durationInFrames={durMapa(c)} fps={FPS_P} width={1080} height={1920} /><Composition id={`${id}-portada`} component={Q} durationInFrames={durMapa(c)} fps={FPS_P} width={1080} height={1920} /></React.Fragment>; })}</>);
