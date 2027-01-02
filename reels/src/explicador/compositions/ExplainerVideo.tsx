// Orquestador: resuelve las anclas de la locución en tiempos de escena y de subestados, monta fondos, transiciones,
// subtítulos, voz y música. 1080x1920 a 60 fps.
import React from 'react';
import { esOscuro } from '../../biblioteca/fondos-meta';
import { Natural, esNatural } from '../../biblioteca/natural-base';
import { AmbienteProvider, DatosDelante } from '../components/Ambiente';
import { AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import type { CasoExplicador, EscenaSpec, EscenaProps, Fondo } from '../types/timeline';
import type { SubWord } from '../subtitles/types';
import { BackgroundLayer } from '../components/BackgroundLayer';
import { DynamicSubtitles } from '../subtitles/DynamicSubtitles';
import { FONDO, ACENTO, C, T } from '../theme/tokens';
import { clamp, easeInOutCubic } from '../animations/easing';
import { Scene01_HookMap } from '../scenes/Scene01_HookMap';
import { Scene02_BreakdownGrid } from '../scenes/Scene02_BreakdownGrid';
import { Scene03_TactileBoard } from '../scenes/Scene03_TactileBoard';
import { Scene04_ComparisonData } from '../scenes/Scene04_ComparisonData';
import { Scene05_ProductUI } from '../scenes/Scene05_ProductUI';
import { Scene06_OutroCTA } from '../scenes/Scene06_OutroCTA';
import { Marco } from '../../Reel';
import { RefMapa, RefCiudad, RefExplosion, RefMovil, RefMesa, RefFiltros, RefEnlace, RefCierre } from '../scenes/RefScenes';
import { RefBuscador, RefRecorte, RefViaje, RefSentencia, RefTijeras, RefBalanza } from '../scenes/RefGoogle';
import { RefLeyes, RefCorona, RefMulta, RefUrna, RefPalomas, RefQuitar, RefSerie } from '../scenes/RefLeyes';
import { RefPuente, RefCable, RefReclamacion, RefAnulado, RefEscudo, RefMotivos, RefMaletas, RefTercero } from '../scenes/RefSchrems';
import { RefVotoHora, RefConsulta, RefOrigen, RefFecha, RefSogatira, RefEstudio } from '../scenes/RefReloj';
import { RefApagado, RefCaduca, RefSalida, RefEngranajes, RefVetos, RefVeintisiete, RefSieteDiez } from '../scenes/RefFinal';
import { RefEstreno, RefDesplegable, RefBloque, RefBolas, RefEtiqueta, RefCinta, RefParlamentos, RefIrlanda } from '../scenes/RefConstitucion';
import { RefFirma, RefEscaparate, RefCarguero, RefDni, RefEspejo, RefApellido, RefCupula, RefLupa } from '../scenes/RefChorizo';
import { RefDedos, RefVotacion, RefRebote, RefCeros, RefMulta as RefMultaCero, RefSillas, RefSupremo, RefMilpuntos, RefBotones } from '../scenes/RefReparto';
import { RefTaximetro, RefCunado, RefLucecita, RefGrabadas, RefAlegato, RefPlano, RefRecurso, RefSonrie } from '../scenes/RefGafas';
import { RefRuleta, RefGol, RefEstanteria, RefEnsayo, RefNormas, RefMatraz, RefBloqueadas, RefLicencia, RefPregunta } from '../scenes/RefApuestas';
import { RefContador, RefTele, RefMultitud, RefDosPalabras, RefVallaPub, RefListaVox, RefArticulo57, RefPortal, RefUrnasVox, RefBarra } from '../scenes/RefRemigracion';
import { RefDetector, RefCartela, RefTranvia, RefProbeta, RefCajas, RefEmpleos, RefSalto, RefVitrina } from '../scenes/RefLisboa';
import { RefSalaDeEspera, RefReyPropone, RefTresPuertas, RefPactoFecha, RefNoSabemos, RefMaletaBruselas, RefVotosFijos, RefSillones, RefSinPrisa, RefArticulo99, RefSalaFinal } from '../scenes/RefVoxEspera';
import { RefBorde, RefAvisoLibro, RefEscudoRoto, RefPactoTrump, RefPlumas, RefEscudoPlan, RefEstable, RefFaro, RefBordeFinal } from '../scenes/RefMangas';
import { RefFinMapa, RefRefugio, RefBarrera, RefMisilReloj, RefCazas, RefLlamada, RefSuCielo, RefArticulo5, RefDosVersiones37, RefFronteraUE } from '../scenes/RefFinlandia';
import { RefCubaMapa, RefPuerto, RefVersiones, RefSueldo, RefFarmacia, RefCulpas, RefPartido, RefCarta, RefDerecho, RefCubaFinal } from '../scenes/RefCuba';
import { RefEstante, RefBanquillo, RefBorra544, RefVotos184, RefVuelta, RefCaja557, RefLegajo, RefPolitica, RefCarteles, RefCena } from '../scenes/RefSedicion';
import { RefGigante, RefExtincion, RefCopias, RefProhibido, RefAviso, RefModelos, RefAplazada, RefNevera, RefVentanilla } from '../scenes/RefLeyIA';
import { RefCajero, RefCola, RefLimbo, RefDentro, RefRescates, RefParo, RefUrnaGriega, RefOchoDias, RefSesentaAnos } from '../scenes/RefGrecia';
import { Respuesta, estado, type DatosVoz } from '../animations/Interpretacion';
import { SubtitulosAcumula } from '../subtitles/SubtitulosAcumula';
import { norm } from '../../util';

export const FPS_EXP = 60;
export const COLA_EXP = 3.2; // segundos de cierre tras la voz
type Palabra = { w: string; s: number; e: number; k?: boolean };
export type ExplainerProps = { caso: CasoExplicador; palabras: { duracion: number; palabras: Palabra[]; subs?: Palabra[] } & DatosVoz };

const ESCENAS: Record<EscenaSpec['tipo'], React.FC<EscenaProps>> = {
  hook_map: Scene01_HookMap, breakdown: Scene02_BreakdownGrid, tactile: Scene03_TactileBoard,
  comparison: Scene04_ComparisonData, product_ui: Scene05_ProductUI, outro: Scene06_OutroCTA,
  ref_mapa: RefMapa, ref_ciudad: RefCiudad, ref_explosion: RefExplosion, ref_movil: RefMovil, ref_mesa: RefMesa, ref_filtros: RefFiltros, ref_enlace: RefEnlace, ref_cierre: RefCierre,
  ref_buscador: RefBuscador, ref_recorte: RefRecorte, ref_viaje: RefViaje, ref_sentencia: RefSentencia, ref_tijeras: RefTijeras, ref_balanza: RefBalanza,
  ref_leyes: RefLeyes, ref_corona: RefCorona, ref_multaley: RefMulta, ref_urna: RefUrna, ref_palomas: RefPalomas, ref_quitar: RefQuitar, ref_serie: RefSerie,
  ref_puente: RefPuente, ref_cable: RefCable, ref_reclamacion: RefReclamacion, ref_anulado: RefAnulado, ref_escudo: RefEscudo, ref_motivos: RefMotivos, ref_maletas: RefMaletas, ref_tercero: RefTercero,
  ref_votohora: RefVotoHora, ref_consulta: RefConsulta, ref_origen: RefOrigen, ref_fecha: RefFecha, ref_sogatira: RefSogatira, ref_estudio: RefEstudio,
  ref_apagado: RefApagado, ref_caduca: RefCaduca, ref_salida: RefSalida, ref_engranajes: RefEngranajes, ref_vetos: RefVetos, ref_veintisiete: RefVeintisiete, ref_sietediez: RefSieteDiez,
  ref_estreno: RefEstreno, ref_desplegable: RefDesplegable, ref_bloque: RefBloque, ref_bolas: RefBolas, ref_etiqueta: RefEtiqueta, ref_cinta: RefCinta, ref_parlamentos: RefParlamentos, ref_irlanda: RefIrlanda,
  ref_firma: RefFirma, ref_escaparate: RefEscaparate, ref_carguero: RefCarguero, ref_dni: RefDni, ref_espejo: RefEspejo, ref_apellido: RefApellido, ref_cupula: RefCupula, ref_lupa: RefLupa,
  ref_taximetro: RefTaximetro, ref_cunado: RefCunado, ref_lucecita: RefLucecita, ref_grabadas: RefGrabadas, ref_alegato: RefAlegato, ref_plano: RefPlano, ref_recurso: RefRecurso, ref_sonrie: RefSonrie,
  ref_ruleta: RefRuleta, ref_gol: RefGol, ref_estanteria: RefEstanteria, ref_ensayo: RefEnsayo, ref_normas: RefNormas, ref_matraz: RefMatraz, ref_bloqueadas: RefBloqueadas, ref_licencia: RefLicencia, ref_pregunta: RefPregunta,
  ref_contador: RefContador, ref_tele: RefTele, ref_multitud: RefMultitud, ref_dospalabras: RefDosPalabras, ref_valla_pub: RefVallaPub, ref_lista_vox: RefListaVox, ref_articulo57: RefArticulo57, ref_portal: RefPortal, ref_urnas_vox: RefUrnasVox, ref_barra: RefBarra,
  ref_detector: RefDetector, ref_cartela: RefCartela, ref_tranvia: RefTranvia, ref_probeta: RefProbeta, ref_cajas: RefCajas, ref_empleos: RefEmpleos, ref_salto: RefSalto, ref_vitrina: RefVitrina,
  ref_gigante: RefGigante, ref_extincion: RefExtincion, ref_copias: RefCopias, ref_prohibido: RefProhibido, ref_aviso: RefAviso, ref_modelos: RefModelos, ref_aplazada: RefAplazada, ref_nevera: RefNevera, ref_ventanilla: RefVentanilla,
  ref_estante: RefEstante, ref_banquillo: RefBanquillo, ref_borra544: RefBorra544, ref_votos184: RefVotos184, ref_vuelta: RefVuelta, ref_caja557: RefCaja557, ref_legajo: RefLegajo, ref_politica: RefPolitica, ref_carteles: RefCarteles, ref_cena: RefCena,
  ref_saladeespera: RefSalaDeEspera, ref_reypropone: RefReyPropone, ref_trespuertas: RefTresPuertas, ref_pactofecha: RefPactoFecha, ref_nosabemos: RefNoSabemos, ref_maletabruselas: RefMaletaBruselas, ref_votosfijos: RefVotosFijos, ref_sillones: RefSillones, ref_sinprisa: RefSinPrisa, ref_articulo99: RefArticulo99, ref_salafinal: RefSalaFinal,
  ref_borde: RefBorde, ref_avisolibro: RefAvisoLibro, ref_escudoroto: RefEscudoRoto, ref_pactotrump: RefPactoTrump, ref_plumas: RefPlumas, ref_escudoplan: RefEscudoPlan, ref_estable: RefEstable, ref_faro: RefFaro, ref_bordefinal: RefBordeFinal,
  ref_finmapa: RefFinMapa, ref_refugio: RefRefugio, ref_barrera: RefBarrera, ref_misilreloj: RefMisilReloj, ref_cazas: RefCazas, ref_llamada: RefLlamada, ref_sucielo: RefSuCielo, ref_articulo5: RefArticulo5, ref_dosversiones37: RefDosVersiones37, ref_fronteraue: RefFronteraUE,
  ref_cubamapa: RefCubaMapa, ref_puerto: RefPuerto, ref_versiones: RefVersiones, ref_sueldo: RefSueldo, ref_farmacia: RefFarmacia, ref_culpas: RefCulpas, ref_partido: RefPartido, ref_carta: RefCarta, ref_derecho: RefDerecho, ref_cubafinal: RefCubaFinal,
  ref_cajero: RefCajero, ref_cola: RefCola, ref_limbo: RefLimbo, ref_dentro: RefDentro, ref_rescates: RefRescates, ref_paro: RefParo, ref_urnagriega: RefUrnaGriega, ref_ochodias: RefOchoDias, ref_sesentaanos: RefSesentaAnos,
  ref_dedos: RefDedos, ref_votacion: RefVotacion, ref_rebote: RefRebote, ref_ceros: RefCeros, ref_multa: RefMultaCero, ref_sillas: RefSillas, ref_supremo: RefSupremo, ref_milpuntos: RefMilpuntos, ref_botones: RefBotones,
};
const FINAL = new Set(['outro', 'ref_cierre']);
const FONDO_PRESET: Record<string, Fondo> = { institutional_map: 'navy', postal_dossier: 'cream', geo_metrics: 'slate' };

const busca = (W: string[], ps: Palabra[], frase: string, desde: number) => {
  const a = norm(frase).split(' ').filter(Boolean);
  for (let k = desde; k < W.length; k++) if (a.every((x, j) => W[k + j] === x)) return k;
  throw new Error(`Ancla no encontrada: «${frase}»`);
};

const Barrido: React.FC<{ color: string }> = ({ color }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 14], [0, 100], { ...clamp, easing: easeInOutCubic });
  const y = interpolate(f, [8, 22], [0, 100], { ...clamp, easing: easeInOutCubic });
  if (f > 22) return null;
  return <AbsoluteFill style={{ background: color, clipPath: `inset(0 ${100 - x}% 0 ${y}%)` }} />;
};

export const ExplainerVideo: React.FC<ExplainerProps> = (p) => <Natural si={esNatural(p.caso.id, p.caso.natural)}><Video {...p} /></Natural>;
const Video: React.FC<ExplainerProps> = ({ caso, palabras }) => {
  const { fps } = useVideoConfig();
  const ps = palabras.palabras; const W = ps.map((p) => norm(p.w));
  const total = palabras.duracion + COLA_EXP;
  // Escenas: inicio en su ancla; beats relativos al inicio de la escena
  let desde = 0;
  const esc = caso.escenas.map((e, i) => {
    const k = i === 0 ? 0 : busca(W, ps, e.en, desde); desde = k + 1;
    return { e, t: i === 0 ? 0 : ps[k].s + (e.tarde ?? 0), k };
  });
  const words: SubWord[] = (palabras.subs ?? ps).map((p) => ({ text: p.w.replace(/CO2/g, 'CO₂'), startMs: p.s * 1000, endMs: p.e * 1000, emphasis: p.k }));
  const fondoDe = (e: EscenaSpec): Fondo => e.fondo || FONDO_PRESET[e.preset];
  // Con un fondo de la biblioteca (ambiente.fondo), la tinta de subtítulos y marca sigue a ese fondo.
  const oscuroDe = (e: EscenaSpec): boolean => e.ambiente?.fondo ? esOscuro(e.ambiente.fondo) : FONDO[fondoDe(e)].oscuro;
  const f0 = (i: number) => Math.round(esc[i].t * fps);
  const f1 = (i: number) => (i + 1 < esc.length ? Math.round(esc[i + 1].t * fps) : Math.ceil(total * fps));
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <style>{['inter-latin-500-normal|500', 'inter-latin-700-normal|700', 'inter-latin-800-normal|800'].map((x) => { const [a, w] = x.split('|'); return `@font-face{font-family:'Inter';src:url(${staticFile('fuentes/' + a + '.woff2')}) format('woff2');font-weight:${w}}`; }).join('') +
        `@font-face{font-family:'JetBrains Mono';src:url(${staticFile('fuentes/jetbrains-mono-latin-700-normal.woff2')}) format('woff2');font-weight:700}@font-face{font-family:'JetBrains Mono';src:url(${staticFile('fuentes/jetbrains-mono-latin-500-normal.woff2')}) format('woff2');font-weight:500}@font-face{font-family:'Caveat';src:url(${staticFile('fuentes/caveat-latin-700-normal.woff2')}) format('woff2');font-weight:400 700}`}</style>
      <Respuesta d={palabras}>{esc.map(({ e, k }, i) => {
        const dur = f1(i) - f0(i); const S = ESCENAS[e.tipo];
        const beats: Record<string, number> = {};
        let d2 = k;
        Object.entries(e.beats || {}).forEach(([nombre, frase]) => { const j = busca(W, ps, frase, d2); beats[nombre] = Math.round((ps[j].s - esc[i].t) * fps); });
        return (
          <Sequence key={i} from={f0(i)} durationInFrames={dur}>
            <BackgroundLayer tipo={fondoDe(e)} />
            <AmbienteProvider s={e.ambiente} dur={dur}><S dur={dur} beats={beats} p={e.props || {}} preset={e.preset} fps={fps} /><DatosDelante /></AmbienteProvider>
            {e.trans === 'barrido' && <Barrido color={oscuroDe(e) ? C.ambar2 : C.navy} />}
            {i > 0 && (e.trans === 'barrido' || e.trans === 'zoom') && <Audio src={staticFile('sonidos/whoosh.wav')} volume={0.35} />}
            {(e.sonidos || []).map((so, j) => {
              const at = typeof so.en === 'number' ? Math.round(so.en * fps) : beats[so.en] ?? 0;
              return <Sequence key={j} from={Math.max(0, at)} layout="none"><Audio src={staticFile(`sonidos/${so.s}.wav`)} volume={so.v ?? 0.45} /></Sequence>;
            })}
          </Sequence>
        );
      })}</Respuesta>
      {/* Subtítulos: el color de tinta sigue al fondo de la escena activa */}
      {esc.map(({ e }, i) => e.tipo === 'outro' ? null : (
        <Sequence key={'s' + i} from={f0(i)} durationInFrames={f1(i) - f0(i)}>
          <Sequence from={-f0(i)} layout="none">{caso.subtitulos?.modo === 'acumula' ? <SubtitulosAcumula words={words} oscuro={oscuroDe(e)} /> : <DynamicSubtitles words={words} modo={caso.subtitulos?.modo || 'pill'} acento={oscuroDe(e) ? C.ambar2 : ACENTO[e.preset]} oscuro={oscuroDe(e)} />}</Sequence>
        </Sequence>
      ))}
      {/* Marca de agua (regla fija): símbolo durante el vídeo; el cierre ya muestra la web */}
      {esc.map(({ e }, i) => FINAL.has(e.tipo) ? null : (
        <Sequence key={'m' + i} from={f0(i)} durationInFrames={f1(i) - f0(i)}>
          <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', top: 1520, display: 'flex', alignItems: 'center', gap: 12, padding: '6px 20px 6px 12px', borderRadius: 16, background: oscuroDe(e) ? 'rgba(13,24,66,.82)' : 'rgba(255,255,255,.86)' }}>
            <Marco tam={54} tinta={oscuroDe(e) ? '#EAE7DC' : C.tinta} azul="#4F7BEA" />
            <span style={{ fontFamily: T.ui, fontWeight: 700, fontSize: 24, color: oscuroDe(e) ? '#EAE7DC' : C.tinta }}>eldespachodeoverton.es</span>
          </div>
        </Sequence>
      ))}
      <Audio src={staticFile(`${caso.id}/voz.wav`)} />
      <Audio src={staticFile(`${caso.id}/musica.wav`)} volume={(f) => interpolate(f, [0, 12, total * fps - 40, total * fps], [0, caso.musica_vol ?? 0.2, caso.musica_vol ?? 0.2, 0], clamp) * estado(palabras, f / fps).mus} />
    </AbsoluteFill>
  );
};
