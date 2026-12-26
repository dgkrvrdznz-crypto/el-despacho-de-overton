// Registro de personajes: cada ficha produce varias piezas con nombre, metadatos y forma de uso.
import React from 'react';
import type { Activo } from './base';
import { Persona, PERSONAS, JURISTAS, FIGURAS, CAJAS, type Ficha, type Gesto, type Pose } from './personajes';
import { BANDERAS } from './banderas';

type Var = { suf: string; pose: Pose; gesto: Gesto; giro?: number; desc: string; emocion: string; funcion: string; anim: string; atrilC?: string };
const ESTILO = 'Ilustración plana con volumen suave del estilo Google Spain v2: caricatura amable, sin texto.';

const VAR_POLITICO: Var[] = [
  { suf: 'RETRATO_SERIO_01', pose: 'busto', gesto: 'serio', desc: 'Busto frontal con gesto serio.', emocion: 'seriedad, autoridad', funcion: 'Presentar al personaje la primera vez que se nombra.', anim: 'Entrada con escala 0,9→1 y rebote leve; parpadeo y respiración con f.' },
  { suf: 'HABLANDO_01', pose: 'busto', gesto: 'habla', desc: 'Busto hablando con la mano abierta; la boca se mueve con el fotograma.', emocion: 'argumento, declaración', funcion: 'Cuando la voz cita lo que dijo o defendió.', anim: 'Boca y mano animadas por f: dejar correr mientras suena la cita.' },
  { suf: 'ENFADO_01', pose: 'busto', gesto: 'enfado', desc: 'Busto con el ceño fruncido y la boca tensa.', emocion: 'enfado, rechazo', funcion: 'Reacción a una sentencia, sanción o derrota documentada.', anim: 'Sacudida corta (shake) al entrar; mejillas ya enrojecidas.' },
  { suf: 'SORPRESA_01', pose: 'busto', gesto: 'sorpresa', desc: 'Busto con cejas levantadas y boca abierta.', emocion: 'sorpresa, incredulidad', funcion: 'Giro del guion: algo que no esperaba.', anim: 'Golpe de escala 1,15→1 sincronizado con el énfasis de la voz.' },
  { suf: 'DISCURSO_ATRIL_01', pose: 'atril', gesto: 'habla', desc: 'Discurso desde un atril con micrófonos, señalando con el dedo.', emocion: 'solemnidad, mensaje público', funcion: 'Comparecencias, discursos ante la ONU o el Parlamento.', anim: 'Subir desde abajo con el atril; el brazo y la boca se mueven con f.' },
  { suf: 'NEGOCIACION_MESA_01', pose: 'mesa', gesto: 'serio', giro: 0.35, desc: 'Sentado a una mesa de negociación con papeles, micro, vaso y su bandera.', emocion: 'negociación, cálculo', funcion: 'Cumbres, negociaciones y reuniones bilaterales (enfrentar a otro con giro opuesto).', anim: 'Colocar dos piezas enfrentadas (giro ±) y acercar la cámara al que habla.' },
  { suf: 'CUERPO_ENTERO_01', pose: 'cuerpo', gesto: 'serio', desc: 'Figura de cuerpo entero de pie.', emocion: 'presencia', funcion: 'Llegadas, fotos de familia, caminar hacia una sede.', anim: 'Deslizar en horizontal con un leve bote; escala según profundidad.' },
  { suf: 'CON_BANDERA_01', pose: 'bandera', gesto: 'serio', desc: 'Busto delante de su bandera ondeando.', emocion: 'representación nacional', funcion: 'Presentar a un país a través de su dirigente.', anim: 'La bandera ondea sola con f; entrar con fundido y escala.' },
];
const VAR_JURISTA: Var[] = [
  VAR_POLITICO[0], VAR_POLITICO[1],
  { suf: 'ESTRADO_01', pose: 'atril', gesto: 'habla', atrilC: '#5C3B22', desc: 'En el estrado de madera, explicando con el dedo levantado.', emocion: 'autoridad intelectual', funcion: 'Explicar una teoría, un alegato o una acusación.', anim: 'Igual que el discurso: boca y brazo con f.' },
  VAR_POLITICO[6],
];
const VAR_FIGURA: Var[] = [
  { suf: 'BUSTO_01', pose: 'busto', gesto: 'serio', desc: 'Busto sin cara.', emocion: 'neutra', funcion: 'Representar un papel (juez, diplomático, ciudadano) sin señalar a nadie.', anim: 'Entrada con rebote; varias copias forman grupo.' },
  { suf: 'CUERPO_ENTERO_01', pose: 'cuerpo', gesto: 'serio', desc: 'Cuerpo entero sin cara.', emocion: 'neutra', funcion: 'Poblar escenas, colas, salas y fronteras.', anim: 'Andar: desplazar con bote; repetir con distinto color.' },
  { suf: 'SALUDO_01', pose: 'saluda', gesto: 'serio', giro: 0.4, desc: 'Cuerpo entero tendiendo la mano.', emocion: 'acuerdo, cortesía', funcion: 'Apretones de manos y presentaciones de credenciales.', anim: 'Dos figuras con giro opuesto que se acercan hasta tocarse las manos.' },
  { suf: 'MESA_01', pose: 'mesa', gesto: 'serio', desc: 'Sentado a una mesa con papeles y micro.', emocion: 'deliberación', funcion: 'Rellenar mesas de negociación y salas de votación.', anim: 'Fila de copias con distinta bandera.' },
];

const slug = (k: string) => k.toUpperCase();
function piezas(cat: 'PERSONAJE' | 'JURISTA' | 'FIGURA', key: string, fi: Ficha, vars: Var[]): Activo[] {
  const real = cat !== 'FIGURA';
  const pais = BANDERAS[fi.pais]?.nombre ?? fi.pais;
  return vars.map((v) => {
    const [x, y, w, h] = CAJAS[v.pose];
    return {
      id: `${cat}_${slug(key)}_${v.suf}`, cat, sub: cat === 'FIGURA' ? 'figura genérica' : fi.epoca ? `figura ${fi.epoca}` : 'figura actual',
      quien: fi.nombre + (fi.rol ? ` (${fi.rol})` : ''), desc: `${fi.nombre}: ${v.desc}`,
      aparece: `${fi.nombre}${real ? '' : ' sin rasgos faciales'}, ${v.pose === 'mesa' ? 'mesa con papeles, micrófono, vaso y bandera de ' + pais : v.pose === 'atril' ? 'atril con micrófonos' : v.pose === 'bandera' ? 'bandera de ' + pais : 'fondo transparente'}.`,
      emocion: v.emocion, funcion: v.funcion,
      usoReel: real ? 'Noticias y análisis en los que aparece este personaje; casos históricos; comparativas entre dirigentes.' : 'Cualquier reel que necesite un papel sin identificar a nadie real.',
      claves: [fi.nombre, ...(fi.rol ? fi.rol.split(/[ ,()]+/).filter((s) => s.length > 4) : []), pais, v.pose, v.gesto, cat.toLowerCase()],
      estilo: ESTILO, w, h, transparente: true, tipo: real ? 'ilustración' : 'ilustración', real: real ? 'real' : 'genérico',
      aviso: [real ? 'Caricatura reconocible por rasgos de siempre: rotular el nombre en pantalla la primera vez. No atribuirle gestos ni frases que no consten.' : 'Sin cara a propósito: no usar para señalar a una persona concreta.', fi.aviso ?? ''].filter(Boolean).join(' '),
      animacion: v.anim, registro: v.pose === 'atril' || v.pose === 'bandera' ? 'marino' : v.pose === 'mesa' ? 'mesa' : 'cualquiera',
      pinta: (f: number) => <g transform={`translate(${-x} ${-y})`}><Persona fi={fi} pose={v.pose} gesto={v.gesto} giro={v.giro ?? 0} f={f} atrilC={v.atrilC} /></g>,
      codigo: `<Persona fi={${cat === 'PERSONAJE' ? 'PERSONAS' : cat === 'JURISTA' ? 'JURISTAS' : 'FIGURAS'}.${key}} pose="${v.pose}" gesto="${v.gesto}"${v.giro ? ` giro={${v.giro}}` : ''} f={f} />`,
    } as Activo;
  });
}

export const REG_PERSONAJES: Activo[] = [
  ...Object.entries(PERSONAS).flatMap(([k, fi]) => piezas('PERSONAJE', k, fi, VAR_POLITICO)),
  ...Object.entries(JURISTAS).flatMap(([k, fi]) => piezas('JURISTA', k, fi, VAR_JURISTA)),
  ...Object.entries(FIGURAS).flatMap(([k, fi]) => piezas('FIGURA', k, fi, VAR_FIGURA)),
];
