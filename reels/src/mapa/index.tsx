import React from 'react'; import { registerRoot, Composition } from 'remotion'; import { ReelMapa, durMapa, FPS_P, CasoMapa } from './ReelMapa';
// Un vídeo por archivo de casos/: el nombre del archivo es el id. No hay que registrar nada.
declare const require: any;
const ctx = require.context('./casos', false, /\.tsx$/);
const casos: [string, CasoMapa][] = ctx.keys().map((k: string) => [k.slice(2, -4), ctx(k).caso]);
registerRoot(() => <>{casos.map(([id, c]) => { const C = () => <ReelMapa c={c} />; return <Composition key={id} id={id} component={C} durationInFrames={durMapa(c)} fps={FPS_P} width={1080} height={1920} />; })}</>);
